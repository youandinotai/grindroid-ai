// GrinDroid Live router.
// Every character card and story ring opens the working local chat (/live/)
// instead of the static /chat page that needs Supabase + Netlify functions.
//
// Strategy is deliberately structural, not just event-based: the card <a>
// elements get their href REWRITTEN to /live/?, so even if another handler on
// the card preventDefaults and opens the legacy preview modal, that modal's
// "Chat" button (which copies the card's href) still lands on /live/.
// A grid-level listener is the second net; a MutationObserver re-applies the
// rewrite when cards or story rings are re-rendered.
(function () {
  'use strict';
  if (window.__grindroidLiveRouter) return;
  window.__grindroidLiveRouter = 1;

  var CHAT_TO_LIVE = /\/chat\?char=/;

  function text(el) {
    if (!el) return '';
    return (el.textContent || '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '')
      .replace(/\s+/g, ' ').trim();
  }

  function firstSrc(card) {
    var v = card.querySelector('video');
    if (v && v.getAttribute('poster')) return v.getAttribute('poster');
    var img = card.querySelector('img.character-image, .story-ring-inner img, img');
    if (img && img.getAttribute('src')) return img.getAttribute('src');
    if (v && v.getAttribute('src')) return v.getAttribute('src');
    return '';
  }

  function ageOf(card) {
    var m = text(card.querySelector('.character-creator')).match(/(\d{2})/);
    return m ? m[1] : '';
  }

  function storyFor(slug) {
    var list = window.INDEX_STORIES || [];
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
    return null;
  }

  function liveUrl(params) {
    var q = [];
    Object.keys(params).forEach(function (k) {
      var v = params[k];
      if (v === undefined || v === null || v === '') return;
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v).slice(0, 800)));
    });
    return '/live/?' + q.join('&');
  }

  function cardParams(card) {
    var slug = card.getAttribute('data-slug') || '';
    if (!slug) {
      var m = (card.getAttribute('href') || '').match(/[?&]char=([^&#]+)/);
      if (m) slug = decodeURIComponent(m[1]);
    }
    if (!slug) return null;
    var desc = text(card.querySelector('.character-description'));
    return {
      char: slug,
      name: text(card.querySelector('.character-name')) || slug.replace(/-/g, ' '),
      age: ageOf(card),
      type: card.getAttribute('data-companion-type') || 'realistic',
      nsfw: card.getAttribute('data-nsfw') === 'true' ? 'true' : 'false',
      avatar: firstSrc(card),
      scene: desc, desc: desc
    };
  }

  function ageOk() {
    try { return localStorage.getItem('trolly_age_verified_21_v1') === 'true'; } catch (e) { return false; }
  }
  function revealOverlays() {
    if (!ageOk()) return;
    document.querySelectorAll('.nsfw-blur-overlay').forEach(function (el) { el.remove(); });
  }

  // Rewrite a card's href in place.
  function rewriteCard(card) {
    if (!card || card.nodeType !== 1) return;
    var p = cardParams(card);
    if (!p) return;
    var want = liveUrl(p);
    if (card.getAttribute('data-live-href') !== want) {
      card.setAttribute('data-live-href', want);
      card.setAttribute('href', want);
    }
  }

  function rewriteAll() {
    document.querySelectorAll('a[href*="/chat?char="], .character-card').forEach(rewriteCard);
  }

  function storyClick(e) {
    var story = e.target.closest('.story-item');
    if (!story) return;
    var slug = story.getAttribute('data-slug') || '';
    if (!slug) return;
    var s = storyFor(slug);
    e.preventDefault(); e.stopPropagation();
    window.location.href = liveUrl({
      char: slug,
      name: text(story.querySelector('.story-name')) || (s && s.name) || '',
      age: (s && s.age) || '',
      type: 'realistic',
      nsfw: story.getAttribute('data-nsfw') === 'true' ? 'true' : 'false',
      avatar: (story.querySelector('.story-ring-inner img') || {}).src || (s && s.avatar) || '',
      scene: (s && s.caption) || '', desc: (s && s.caption) || ''
    });
  }

  function wireStories() {
    document.querySelectorAll('.story-item').forEach(function (el) {
      if (el.__liveWired) return;
      el.__liveWired = 1;
      el.addEventListener('click', storyClick, true);
    });
  }

  // Grid-level fallback: proven to receive clicks even when a card's own
  // handlers swallow them.
  function gridClick(e) {
    if (e.target.closest('.story-gate, .story-gate-btn')) return;
    if (e.target.closest('.nsfw-blur-overlay, .nsfw-blur-overlay-btn') && !ageOk()) return;
    var card = e.target.closest('.character-card, a[href*="/chat?char="], [data-slug][data-companion-type]');
    if (!card) return;
    var p = cardParams(card);
    if (!p) return;
    e.preventDefault(); e.stopPropagation();
    window.location.href = liveUrl(p);
  }

  // The card <video> elements point at local placeholder clips (/ _remake/media)
  // that are not real footage. Their POSTER is the real R2 portrait, so swap in
  // the poster as a still image. This is what makes the grid look like a real
  // companion site instead of a wall of gradients.
  function upgradeCardMedia() {
    document.querySelectorAll('.character-card').forEach(function (card) {
      if (card.__liveMedia) return;
      var v = card.querySelector('video');
      if (!v) return;
      var poster = v.getAttribute('poster');
      if (!poster || !/^https?:\/\//.test(poster)) return;
      card.__liveMedia = 1;
      var img = document.createElement('img');
      img.className = 'character-image';
      img.src = poster;
      img.alt = (card.querySelector('.character-name') || {}).textContent || '';
      img.loading = 'lazy';
      img.style.cssText = 'object-fit:cover;width:100%;display:block;';
      v.style.display = 'none';
      v.setAttribute('preload', 'none');
      try { v.pause(); } catch (e) {}
      v.parentNode.insertBefore(img, v);
    });
  }

  function revealStories() {
    if (!ageOk()) return;
    document.querySelectorAll('.stories-row').forEach(function (row) {
      row.setAttribute('data-nsfw-revealed', 'true');
      row.setAttribute('data-locked', 'false');
    });
    document.querySelectorAll('.story-item').forEach(function (el) {
      el.removeAttribute('data-locked');
    });
  }

  function hidePlaceholderSections() {
    var s = document.getElementById('grindroid-display-section');
    if (s && !s.__liveHidden) { s.__liveHidden = 1; s.style.display = 'none'; }
  }

  function wire() {
    rewriteAll();
    wireStories();
    upgradeCardMedia();
    revealStories();
    hidePlaceholderSections();
    var grid = document.getElementById('charactersGrid');
    if (grid && !grid.__liveWired) { grid.__liveWired = 1; grid.addEventListener('click', gridClick, true); }
    var strip = document.querySelector('.stories-row');
    if (strip && !strip.__liveWired) { strip.__liveWired = 1; strip.addEventListener('click', gridClick, true); }
  }

  // Re-apply after dynamic renders.
  try {
    var mo = new MutationObserver(function () { wire(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  // Strong capture: story circles become usable motion cards that open /live/.
  document.addEventListener('click', function (e) {
    var story = e.target.closest && e.target.closest('.story-item[data-slug]');
    if (!story) return;
    if (e.target.closest('.story-gate, .story-gate-btn')) return;
    storyClick(e);
  }, true);

  // Poll for the first few seconds too (age gate + late injections).
  var n = 0;
  var t = setInterval(function () {
    wire();
    revealOverlays();
    if (++n > 40) clearInterval(t);
  }, 800);
  document.addEventListener('DOMContentLoaded', wire);
})();
