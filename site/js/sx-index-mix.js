// Homepage for SIGNED-IN FREE users only: the first 12 Selira cards alternate with 12 Secrets companions
// (Selira, Secrets, Selira, ...) and the grid ends there (no more companions below, no loader).
// Logged-out visitors and paid members get the normal page. A Secrets card opens the profile modal from sx-companion.js.
// Only the default view is mixed: when a filter or search rebuilds the grid with other cards, nothing is changed.
(function () {
  'use strict';
  var COUNT = 12, i18n = {}, grid, baseSet = null, data = null, busy = false;
  var short = function (t) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > 125 ? t.slice(0, 122).replace(/\s+\S*$/, '') + '...' : t; };
  var fmt = function (n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(Math.round(n)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };

  function seliraCards() {
    return Array.prototype.filter.call(grid.children, function (c) { return c.matches && c.matches('a.character-card') && !c.hasAttribute('data-sx-model') && (c.style.display !== 'none' || c.hasAttribute('data-sx-cut')); });
  }

  function build(c, ageTpl) {
    var tr = i18n[c.id]; if (tr) { c = Object.assign({}, c, { description: tr.desc || c.description, tags: tr.tags != null ? tr.tags : c.tags }); }
    var v = '/secrets-media/' + c.id + '/preview.mp4', im = '/secrets-media/' + c.id + '/card.webp';
    var age = ageTpl.replace(/\d+/, String(c.age));
    var a = document.createElement('a');
    a.href = '#'; a.className = 'character-card';
    a.setAttribute('data-sx-model', c.id); a.setAttribute('data-sx-name', c.name); a.setAttribute('data-sx-age', c.age);
    a.setAttribute('data-sx-loc', c.location || ''); a.setAttribute('data-sx-desc', c.description || ''); a.setAttribute('data-sx-tags', c.tags || '');
    a.setAttribute('data-sx-video', v); a.setAttribute('data-sx-img', im); a.setAttribute('data-sx-chats', fmt(c.messagesCount || 0)); a.setAttribute('data-video-url', v);
    a.style.cssText = 'text-decoration:none;color:inherit;';
    a.innerHTML = '<video class="character-image" width="400" height="380" src="' + v + '" poster="' + im + '" muted loop autoplay playsinline webkit-playsinline preload="metadata" style="object-fit:cover;opacity:1;"></video>' +
      '<div class="video-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="8 5 19 12 8 19"></polygon></svg></div>' +
      '<div class="character-info"><h3 class="character-name">' + esc(c.name) + '</h3><div class="character-creator"><span>' + esc(age) + '</span></div>' +
      '<span class="stat-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> ' + fmt(c.messagesCount || 0) + '</span>' +
      '<p class="character-description">' + esc(short(c.description)) + '</p></div>';
    return a;
  }

  // Put the first 12 Selira cards and the 12 Secrets cards in strict alternation (Selira first).
  // Runs again after the page's own scripts reshuffle the grid; filters/search (other cards) are left alone.
  function apply() {
    if (busy || !grid || !data) return;
    var cards = seliraCards();
    if (cards.length < COUNT) return;
    var first = cards.slice(0, COUNT).map(function (c) { return c.getAttribute('href') || ''; });
    if (baseSet === null) { if (location.search) return; baseSet = first; }   // first run must be the default home view
    var overlap = first.filter(function (h) { return baseSet.indexOf(h) >= 0; }).length;
    if (overlap < 8) return;                                                  // filtered / other grid: leave it alone
    var sx = Array.prototype.filter.call(grid.children, function (c) { return c.hasAttribute && c.hasAttribute('data-sx-model'); });
    if (!sx.length) {
      var tpl = ((cards[0].querySelector('.character-creator span') || {}).textContent || 'Age 0');
      for (var i = 0; i < COUNT && i < data.length; i++) sx.push(build(data[i], tpl));
    }
    var want = [];
    for (var j = 0; j < COUNT; j++) { want.push(cards[j]); if (sx[j]) want.push(sx[j]); }
    want.forEach(function (c) { if (c.hasAttribute('data-sx-cut')) { c.removeAttribute('data-sx-cut'); c.style.display = ''; } });   // a card we hid earlier can be back in the first 24
    ensureCreateCta();
    var cur = Array.prototype.filter.call(grid.children, function (c) { return c.matches && c.matches('a.character-card'); }).slice(0, want.length);
    var same = cur.length === want.length && cur.every(function (c, k) { return c === want[k]; });
    if (same) { cutOff(want.length); return; }
    busy = true;
    var anchor = want.map(function (c) { return c.parentNode === grid ? c : null; }).filter(Boolean)[0] || grid.firstChild;
    var ref = anchor ? anchor.previousSibling : null;
    var frag = document.createDocumentFragment();
    want.forEach(function (c) { frag.appendChild(c); });
    grid.insertBefore(frag, ref ? ref.nextSibling : grid.firstChild);
    cutOff(want.length);
    setTimeout(function () { busy = false; }, 0);
  }

  // the grid ends at 24 cards, but free users can still make their own companion: the page's own
  // "Create your own AI companion" button (normally added when the list is fully loaded) goes right under it
  function ensureCreateCta() {
    if (document.getElementById('createCompanionCTA')) return;
    if (typeof window.addCreateCompanionCTA === 'function') { try { window.addCreateCompanionCTA(grid); } catch (e) {} }
  }

  // nothing below the 24 cards: later cards, the "create companion" block and the loader are hidden
  function cutOff(n) {
    var seen = 0;
    Array.prototype.forEach.call(grid.children, function (c) {
      var isCard = c.matches && c.matches('a.character-card');
      var hiddenByPage = isCard && c.style.display === 'none' && !c.hasAttribute('data-sx-cut');
      if (isCard && !hiddenByPage) { seen++; if (seen <= n) return; }
      else if (hiddenByPage || seen < n) return;
      c.setAttribute('data-sx-cut', '1'); if (c.style.display !== 'none') c.style.display = 'none';
    });
  }

  // signed in with a free plan (user_plan is 'Free' or not stored yet)
  function signedInFree() {
    var u = localStorage.getItem('user') || localStorage.getItem('user_email');
    if (!u) return false;
    var plan = (localStorage.getItem('user_plan') || 'free').toLowerCase();
    return plan === 'free';
  }

  var pending = false;
  function schedule() { if (pending) return; pending = true; setTimeout(function () { pending = false; apply(); }, 250); }

  function start() {
    if (!signedInFree()) return;
    grid = document.getElementById('charactersGrid');
    if (!grid) return;
    var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    var getJson = function (u) { return fetch(u).then(function (r) { return r.json(); }); };
    Promise.all([getJson('/secrets-media/sets/index-mix.json'), lang === 'en' ? Promise.resolve({}) : getJson('/secrets-media/sets/index-mix-i18n.json').catch(function () { return {}; })]).then(function (r) {
      data = r[0]; i18n = (r[1] && r[1][lang]) || {};
      apply();
      new MutationObserver(schedule).observe(grid, { childList: true });
      [1500, 4000, 8000].forEach(function (t) { setTimeout(apply, t); });   // the page hides/reorders some cards a little later
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
