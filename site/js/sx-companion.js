// Secrets companions in the SEO grids (test on ai-slut first).
// A grid card with data-sx-model opens a profile modal in Selira's own style. Chat / Generate in that modal
// open a short notice that the visitor is being sent to Secrets, then go there with the FirstPromoter link
// (fpr=bnx, sub-id per placement). Nothing here touches Selira's own cards.
(function () {
  'use strict';
  var BASE = 'https://www.secrets.ai/model/';
  var page = (location.pathname.replace(/^\/+|\.html$/g, '').replace(/\//g, '-') || 'home').slice(0, 40);

  function secretsUrl(id, action) {
    return BASE + encodeURIComponent(id) + '?fpr=bnx&fp_sid=' + encodeURIComponent('seo-' + action + '-' + page);
  }
  function T(k, v) { return typeof window.sxText === "function" ? window.sxText(k, v) : k; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = '' +
    '.sxc-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(5,4,10,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;}' +
    '.sxc-card{position:relative;width:100%;max-width:820px;max-height:92vh;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;background:#141414;border:1px solid rgba(206,147,216,.35);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.6);color:#f5f0f5;}' +
    '.sxc-media{position:relative;background:#0a0a0a;min-height:420px;}' +
    '.sxc-media video,.sxc-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}' +
    '.sxc-info{padding:28px 26px 24px;display:flex;flex-direction:column;min-width:0;}' +
    '.sxc-x{position:absolute;top:12px;right:12px;z-index:3;width:34px;height:34px;border-radius:50%;border:0;background:rgba(10,10,10,.7);color:#fff;font-size:20px;line-height:1;cursor:pointer;}' +
    '.sxc-name{font-family:"Playfair Display",Georgia,serif;font-size:30px;font-weight:700;margin:0 0 4px;color:#fff;}' +
    '.sxc-meta{font-size:13px;color:#b3aab3;margin:0 0 14px;}' +
    '.sxc-desc{font-size:14px;line-height:1.6;color:#d8d0d8;margin:0 0 14px;max-height:150px;overflow:hidden;}' +
    '.sxc-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px;}' +
    '.sxc-tags span{padding:4px 10px;border-radius:999px;background:rgba(206,147,216,.14);border:1px solid rgba(206,147,216,.3);font-size:12px;color:#e6c9ec;}' +
    '.sxc-stats{display:flex;gap:16px;font-size:13px;color:#b3aab3;margin:0 0 18px;}' +
    '.sxc-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto;}' +
    '.sxc-btn{padding:14px 12px;border-radius:12px;border:1px solid rgba(206,147,216,.45);background:transparent;color:#fff;font-size:15px;font-weight:600;cursor:pointer;text-align:center;text-decoration:none;display:block;}' +
    '.sxc-btn.primary{background:linear-gradient(135deg,#ce93d8,#ec4899);border-color:transparent;color:#120612;}' +
    '.sxc-note{margin:12px 0 0;font-size:11px;color:#8f858f;text-align:center;}' +
    '.sxc-redirect{max-width:440px;display:block;padding:28px 26px 22px;}' +
    '.sxc-redirect h2{font-family:"Playfair Display",Georgia,serif;font-size:24px;margin:0 0 10px;color:#fff;line-height:1.2;}' +
    '.sxc-redirect p{font-size:14px;line-height:1.6;color:#d8d0d8;margin:0 0 14px;}' +
    '.sxc-redirect .sxc-deal{padding:12px 14px;border-radius:12px;background:rgba(236,72,153,.12);border:1px solid rgba(236,72,153,.4);color:#fff;font-weight:600;font-size:14px;}' +
    '.sxc-count{font-size:12px;color:#b3aab3;text-align:center;margin:10px 0 0;}' +
    '.sxc-later{display:block;width:100%;margin-top:6px;padding:10px;border:0;background:none;color:#a59aa5;font-size:14px;font-weight:600;cursor:pointer;}' +
    '@media (max-width:700px){.sxc-overlay{align-items:flex-end;padding:0;}.sxc-card{grid-template-columns:1fr;max-width:100%;max-height:94vh;overflow:auto;border-radius:18px 18px 0 0;}.sxc-media{min-height:0;height:260px;}.sxc-info{padding:18px 18px 20px;}.sxc-name{font-size:24px;}.sxc-redirect{padding:22px 18px 20px;}}';

  function ensureCss() {
    if (document.getElementById('sxc-css')) return;
    var st = document.createElement('style'); st.id = 'sxc-css'; st.textContent = css; document.head.appendChild(st);
  }
  function close(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function overlay(inner, cls) {
    ensureCss();
    var o = document.createElement('div'); o.className = 'sxc-overlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.innerHTML = '<div class="sxc-card ' + (cls || '') + '">' + inner + '</div>';
    document.body.appendChild(o);
    return o;
  }

  // 1) the profile modal (Selira style)
  function openProfile(d) {
    var tags = (d.tags || '').split(',').filter(Boolean).slice(0, 5).map(function (t) { return '<span>' + esc(t.replace(/-/g, ' ')) + '</span>'; }).join('');
    var o = overlay(
      '<button type="button" class="sxc-x" data-close aria-label="Close">×</button>' +
      '<div class="sxc-media"><video src="' + esc(d.video) + '" poster="' + esc(d.img) + '" autoplay muted loop playsinline preload="auto"></video></div>' +
      '<div class="sxc-info">' +
        '<h2 class="sxc-name">' + esc(d.name) + '</h2>' +
        '<p class="sxc-meta">' + esc(d.agelabel || ('Age ' + d.age)) + (d.loc ? ' · ' + esc(d.loc) : '') + '</p>' +
        '<p class="sxc-desc">' + esc(d.desc) + '</p>' +
        (tags ? '<div class="sxc-tags">' + tags + '</div>' : '') +
        (d.chats ? '<div class="sxc-stats"><span>💬 ' + esc(T('messages', { n: d.chats })) + '</span></div>' : '') +
        '<div class="sxc-actions">' +
          '<button type="button" class="sxc-btn primary" data-act="chat">' + esc(T('btnChat', { name: d.name })) + '</button>' +
          '<button type="button" class="sxc-btn" data-act="gen">' + esc(T('btnGen')) + '</button>' +
        '</div>' +
        '<p class="sxc-note">' + esc(T('note', { name: d.name })) + '</p>' +
      '</div>');
    o.addEventListener('click', function (e) {
      if (e.target === o || e.target.closest('[data-close]')) { close(o); return; }
      var b = e.target.closest('[data-act]'); if (!b) return;
      close(o); openRedirect(d, b.getAttribute('data-act'));
    });
  }

  // 2) the notice that explains the visitor is sent to Secrets, then the redirect with the affiliate link
  // the notice is the shared Selira x Secrets popup (js/sx-notice.js) with this companion in it:
  // her own preview video on the right, info on the left, link to her page on Secrets
  function openRedirect(d, action) {
    if (typeof window.sxShowSecretsNotice === "function") {
      window.sxShowSecretsNotice("seo-" + action + "-" + page, {
        custom: true,
        titleHtml: T(action === "gen" ? "titleGen" : "titleChat", { name: "<span>" + esc(d.name) + "</span>" }),
        leadHtml: esc(T("intro", { name: d.name })) + " <strong style=\"color:#ff00aa;font-weight:800;\">" + esc(T(action === "gen" ? "partGen" : "partChat")) + "</strong>",
        href: secretsUrl(d.id, action), noPrice: true, laterLabel: T("stay"), video: d.video, poster: d.img
      });
      return;
    }
    // the shared popup is not on this page yet: load it, then show it (no redirect of our own)
    var s = document.createElement("script"); s.src = "/js/sx-notice__bb10fbe7.js";
    s.onload = function () { if (typeof window.sxShowSecretsNotice === "function") openRedirect(d, action); };
    document.head.appendChild(s);
  }

  // click on a Secrets card: capture phase, so the page's own card handlers never navigate away
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.character-card[data-sx-model]');
    if (!c) return;
    e.preventDefault(); e.stopImmediatePropagation();
    openProfile({
      id: c.getAttribute('data-sx-model'), name: c.getAttribute('data-sx-name'), age: c.getAttribute('data-sx-age'),
      loc: c.getAttribute('data-sx-loc'), agelabel: c.getAttribute('data-sx-agelabel'), desc: c.getAttribute('data-sx-desc'), tags: c.getAttribute('data-sx-tags'),
      video: c.getAttribute('data-sx-video'), img: c.getAttribute('data-sx-img'), chats: c.getAttribute('data-sx-chats'),
    });
  }, true);

  window.sxCompanion = { open: openProfile, redirect: openRedirect, url: secretsUrl };
})();
