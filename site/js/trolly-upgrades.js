// Trolly.ai upgrades: 5 features wired to local free endpoints (OmniRoute/Ollama/local image).
// Runs as a progressive enhancement overlay on the static remake.
(function () {
  'use strict';
  const CFG = () => (window.TROLLY_CONFIG || { endpoints: {}, features: {} });
  const EP = () => CFG().endpoints || {};
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn);
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function toast(msg, kind = 'info') {
    let host = document.getElementById('trolly-toast-host');
    if (!host) { host = document.createElement('div'); host.id = 'trolly-toast-host'; document.body.appendChild(host); }
    const t = document.createElement('div');
    t.className = `trolly-toast ${kind}`;
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  async function chatComplete(messages, opts = {}) {
    const ep = EP();
    // Try OmniRoute/OpenAI-compatible first, then Ollama chat
    try {
      const r = await fetch((ep.chatBaseUrl || 'http://127.0.0.1:20128/v1').replace(/\/$/, '') + '/chat/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: opts.model || ep.chatModel || 'auto/free', messages, temperature: opts.temperature ?? 0.8, stream: false })
      });
      if (r.ok) {
        const j = await r.json();
        const text = j?.choices?.[0]?.message?.content || j?.choices?.[0]?.text;
        if (text) return { text, via: 'omniroute' };
      }
    } catch (_) {}
    try {
      const base = (ep.ollamaBaseUrl || 'http://127.0.0.1:11434').replace(/\/$/, '');
      const r = await fetch(base + '/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: ep.ollamaModel || 'llama3.2', messages, stream: false })
      });
      if (r.ok) {
        const j = await r.json();
        const text = j?.message?.content || j?.response;
        if (text) return { text, via: 'ollama' };
      }
    } catch (_) {}
    throw new Error('No local chat endpoint reachable (tried OmniRoute and Ollama).');
  }

  async function generateImage(prompt, opts = {}) {
    const ep = EP();
    const base = (ep.imageBaseUrl || 'http://127.0.0.1:42043').replace(/\/$/, '');
    const body = {
      prompt,
      negative_prompt: opts.negative_prompt || 'blurry, low quality, watermark, deformed',
      n: opts.n || 1,
      size: opts.size || '512x768',
      response_format: 'b64_json',
      steps: opts.steps ?? 24,
      cfg_scale: opts.cfg_scale ?? 7,
      seed: opts.seed ?? -1,
      sample_method: opts.sample_method || 'euler_a',
      model: ep.imageModel || undefined
    };
    const r = await fetch(base + '/v1/images/generations', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error('Image endpoint error: ' + r.status);
    const j = await r.json();
    const b64 = j?.data?.[0]?.b64_json;
    if (!b64) throw new Error('No image data returned');
    return 'data:image/png;base64,' + b64;
  }

  // ---------- Memory Vault (local, inspectable/exportable) ----------
  const MV_KEY = 'trolly_memory_vault_v1';
  function mvLoad() { try { return JSON.parse(localStorage.getItem(MV_KEY) || '[]'); } catch { return []; } }
  function mvSave(items) { localStorage.setItem(MV_KEY, JSON.stringify(items)); }
  function mvAdd(text, meta = {}) {
    if (!text) return;
    const items = mvLoad();
    items.unshift({ id: 'mem_' + Date.now() + '_' + Math.random().toString(36).slice(2,7), text: String(text), ts: new Date().toISOString(), ...meta });
    mvSave(items.slice(0, 500));
  }

  // ---------- Story Arcs (episodes + recap) ----------
  const ARC_KEY = 'trolly_story_arcs_v1';
  function arcsLoad() { try { return JSON.parse(localStorage.getItem(ARC_KEY) || '{"arcs":[],"episodes":[]}'); } catch { return {arcs:[],episodes:[]}; } }
  function arcsSave(d) { localStorage.setItem(ARC_KEY, JSON.stringify(d)); }

  // ---------- Vibe Mixer state ----------
  const VIBE_KEY = 'trolly_vibe_v1';
  const vibes = ['wholesome','flirty','wild','cozy','chaotic'];
  function vibeLoad() { try { return JSON.parse(localStorage.getItem(VIBE_KEY) || '["flirty"]'); } catch { return ['flirty']; } }
  function vibeSave(v) { localStorage.setItem(VIBE_KEY, JSON.stringify(v)); }
  function applyVibeFilter() {
    const active = vibeLoad();
    document.documentElement.dataset.trollyVibe = active.join(',');
    // lightweight visual reweight: bias card opacity/order subtly based on data attrs if present
    const cards = document.querySelectorAll('[data-vibe], .character-card, .companion-card');
    cards.forEach((el, i) => {
      const tag = (el.getAttribute('data-vibe') || vibes[i % vibes.length]).toLowerCase();
      const hit = active.some(v => tag.includes(v));
      el.style.transition = 'opacity .2s ease, transform .2s ease';
      el.style.opacity = hit || !active.length ? '1' : '0.45';
    });
  }

  // ---------- UI shell ----------
  function injectStyles() {
    if (document.getElementById('trolly-upgrades-style')) return;
    const s = document.createElement('style');
    s.id = 'trolly-upgrades-style';
    s.textContent = `
      :root { --trolly-pink:#ff2e88; --trolly-yellow:#ffd166; --trolly-red:#ff4d4d; --trolly-bg:#0b0710; }
      #trolly-upgrades-fab {
        position: fixed; right: 16px; bottom: 16px; z-index: 9999;
        background: linear-gradient(135deg,var(--trolly-pink),var(--trolly-red));
        color:#fff; border:2px solid var(--trolly-red); border-radius: 999px;
        padding: 12px 16px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,.45);
      }
      #trolly-upgrades-panel {
        position: fixed; right: 16px; bottom: 72px; width: min(420px, calc(100vw - 24px)); max-height: 72vh;
        overflow: auto; z-index: 9999; background: #120a18; color:#fff7fa; border:2px solid var(--trolly-red);
        border-radius: 16px; padding: 14px; display:none; box-shadow: 0 18px 50px rgba(0,0,0,.55);
        font-family: Inter, system-ui, sans-serif;
      }
      #trolly-upgrades-panel.open { display:block; }
      .trolly-u-title { font-family: "Playfair Display", Georgia, serif; font-size: 20px; margin: 0 0 8px; }
      .trolly-u-tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
      .trolly-u-tab { background:#1b1224; color:#e9dff2; border:1px solid var(--trolly-red); border-radius:999px; padding:6px 10px; font-size:12px; cursor:pointer; }
      .trolly-u-tab.active { background: var(--trolly-pink); color:#fff; }
      .trolly-u-sec { display:none; } .trolly-u-sec.active { display:block; }
      .trolly-chip { display:inline-flex; align-items:center; gap:6px; border:1px solid var(--trolly-yellow); color:#ffe9a8; border-radius:999px; padding:6px 10px; margin:4px 6px 4px 0; cursor:pointer; font-size:12px; }
      .trolly-chip.on { background: rgba(255,209,102,.18); box-shadow: inset 0 0 0 1px var(--trolly-yellow); }
      .trolly-u-btn { background: var(--trolly-pink); color:#fff; border:1px solid var(--trolly-red); border-radius:10px; padding:8px 12px; cursor:pointer; font-weight:600; }
      .trolly-u-btn.alt { background:#24162f; color:#f2e9f8; }
      .trolly-u-input, .trolly-u-textarea, .trolly-u-select { width:100%; box-sizing:border-box; background:#0b0710; color:#fff7fa; border:1px solid #5a2a40; border-radius:10px; padding:8px 10px; margin:6px 0; }
      .trolly-u-textarea { min-height: 80px; resize: vertical; }
      .trolly-mem { border:1px solid #3a2240; border-radius:10px; padding:8px; margin:6px 0; background:#160f1c; }
      .trolly-mem small { color:#b8a7c6; }
      .trolly-row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
      .trolly-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap:8px; }
      .trolly-panel-img { width:100%; aspect-ratio: 2/3; object-fit: cover; border-radius:10px; border:1px solid #4a2940; background:#0b0710; }
      .trolly-muted { color:#bbaecc; font-size:12px; }
      #trolly-toast-host { position: fixed; left: 16px; bottom: 16px; z-index: 10000; display:flex; flex-direction:column; gap:8px; }
      .trolly-toast { background:#1b1224; color:#fff; border:1px solid var(--trolly-red); border-radius:10px; padding:10px 12px; max-width: 320px; box-shadow:0 8px 24px rgba(0,0,0,.4); }
      .trolly-toast.error { border-color:#ff6b6b; } .trolly-toast.ok { border-color:#ffd166; }
      .trolly-name-accent { color: var(--trolly-pink) !important; text-shadow: 0 0 10px rgba(255,46,136,.25); }
      .trolly-badge { display:inline-block; font-size:10px; padding:2px 6px; border-radius:999px; border:1px solid var(--trolly-yellow); color:var(--trolly-yellow); margin-left:6px; vertical-align:middle; }
      .trolly-endpoints { font-size:11px; color:#cdbfd8; line-height:1.4; background:#160f1c; border:1px dashed #4a2940; border-radius:10px; padding:8px; margin-top:8px; }
    `;
    document.head.appendChild(s);
  }

  function buildPanel() {
    if (document.getElementById('trolly-upgrades-panel')) return;
    injectStyles();
    const fab = document.createElement('button');
    fab.id = 'trolly-upgrades-fab';
    fab.type = 'button';
    fab.textContent = 'Trolly Upgrades';
    const panel = document.createElement('div');
    panel.id = 'trolly-upgrades-panel';
    panel.innerHTML = `
      <div class="trolly-u-title">Trolly Upgrades <span class="trolly-badge">local</span></div>
      <div class="trolly-u-tabs">
        <button class="trolly-u-tab active" data-tab="vibe">Vibe Mixer</button>
        <button class="trolly-u-tab" data-tab="memory">Memory Vault</button>
        <button class="trolly-u-tab" data-tab="arcs">Story Arcs</button>
        <button class="trolly-u-tab" data-tab="director">Director Mode</button>
        <button class="trolly-u-tab" data-tab="crossover">Crossover</button>
      </div>
      <div class="trolly-u-sec active" data-sec="vibe">
        <div class="trolly-muted">Pick moods to re-weight the feed/grid. Saved locally.</div>
        <div id="trolly-vibe-chips"></div>
        <div class="trolly-row" style="margin-top:8px"><button class="trolly-u-btn alt" id="trolly-vibe-clear">Clear</button><button class="trolly-u-btn" id="trolly-vibe-apply">Apply vibes</button></div>
      </div>
      <div class="trolly-u-sec" data-sec="memory">
        <div class="trolly-muted">Open Memory Vault: inspect, edit, delete, export. Nothing hidden.</div>
        <textarea class="trolly-u-textarea" id="trolly-mem-text" placeholder="Add a memory/fact to keep..."></textarea>
        <div class="trolly-row"><button class="trolly-u-btn" id="trolly-mem-add">Save memory</button><button class="trolly-u-btn alt" id="trolly-mem-export">Export JSON</button><button class="trolly-u-btn alt" id="trolly-mem-clear">Forget all</button></div>
        <div id="trolly-mem-list"></div>
      </div>
      <div class="trolly-u-sec" data-sec="arcs">
        <div class="trolly-muted">Story Arcs with episode recaps via local chat (OmniRoute → Ollama fallback).</div>
        <input class="trolly-u-input" id="trolly-arc-title" placeholder="Arc title (e.g. Neon Summer)" />
        <textarea class="trolly-u-textarea" id="trolly-arc-notes" placeholder="What happened this session / cliffhanger notes..."></textarea>
        <div class="trolly-row"><button class="trolly-u-btn" id="trolly-arc-recap">Generate "Previously on…" recap</button></div>
        <div id="trolly-arc-out" class="trolly-mem" style="white-space:pre-wrap"></div>
      </div>
      <div class="trolly-u-sec" data-sec="director">
        <div class="trolly-muted">Director Mode: storyboard strip via local image endpoint (OpenAI-compatible /v1/images/generations).</div>
        <textarea class="trolly-u-textarea" id="trolly-dir-prompt" placeholder="Scene prompt (style, character, outfit, location, mood)"></textarea>
        <div class="trolly-row"><select class="trolly-u-select" id="trolly-dir-panels" style="max-width:140px"><option value="1">1 panel</option><option value="3" selected>3 panels</option><option value="6">6 panels</option></select><button class="trolly-u-btn" id="trolly-dir-gen">Generate strip</button></div>
        <div id="trolly-dir-status" class="trolly-muted"></div>
        <div id="trolly-dir-grid" class="trolly-grid"></div>
      </div>
      <div class="trolly-u-sec" data-sec="crossover">
        <div class="trolly-muted">Crossover Group Chat: companions talk to each other via local chat endpoint.</div>
        <input class="trolly-u-input" id="trolly-xo-cast" placeholder="Cast (comma-separated names)" value="Riley, Nova, Mara" />
        <input class="trolly-u-input" id="trolly-xo-scene" placeholder="Scene setup" value="Late-night neon diner after closing" />
        <textarea class="trolly-u-textarea" id="trolly-xo-user" placeholder="Optional: jump in as yourself (leave blank to just watch)"></textarea>
        <div class="trolly-row"><button class="trolly-u-btn" id="trolly-xo-run">Play scene</button></div>
        <div id="trolly-xo-out" class="trolly-mem" style="white-space:pre-wrap"></div>
      </div>
      <div class="trolly-endpoints" id="trolly-endpoints"></div>
    `;
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener('click', () => panel.classList.toggle('open'));
    panel.querySelectorAll('.trolly-u-tab').forEach(btn => on(btn, 'click', () => {
      panel.querySelectorAll('.trolly-u-tab').forEach(b => b.classList.toggle('active', b === btn));
      panel.querySelectorAll('.trolly-u-sec').forEach(s => s.classList.toggle('active', s.dataset.sec === btn.dataset.tab));
    }));

    // Vibe mixer
    const chipsHost = $('#trolly-vibe-chips', panel);
    function renderVibes() {
      const active = new Set(vibeLoad());
      chipsHost.innerHTML = vibes.map(v => `<span class="trolly-chip ${active.has(v)?'on':''}" data-vibe="${v}">${v}</span>`).join('');
      chipsHost.querySelectorAll('.trolly-chip').forEach(ch => on(ch, 'click', () => { ch.classList.toggle('on'); }));
    }
    renderVibes();
    on($('#trolly-vibe-apply', panel), 'click', () => {
      const sel = [...chipsHost.querySelectorAll('.trolly-chip.on')].map(x => x.dataset.vibe);
      vibeSave(sel); applyVibeFilter(); toast('Vibes applied: ' + (sel.join(', ') || 'none'), 'ok');
    });
    on($('#trolly-vibe-clear', panel), 'click', () => { vibeSave([]); renderVibes(); applyVibeFilter(); });

    // Memory vault
    function renderMem() {
      const list = $('#trolly-mem-list', panel);
      const items = mvLoad();
      list.innerHTML = items.length ? items.map(it => `<div class="trolly-mem" data-id="${it.id}"><div>${esc(it.text)}</div><small>${esc(it.ts)}</small><div class="trolly-row" style="margin-top:6px"><button class="trolly-u-btn alt trolly-mem-del" data-id="${it.id}">Forget</button></div></div>`).join('') : '<div class="trolly-muted">No memories yet.</div>';
      list.querySelectorAll('.trolly-mem-del').forEach(b => on(b, 'click', () => { mvSave(mvLoad().filter(x => x.id !== b.dataset.id)); renderMem(); }));
    }
    renderMem();
    on($('#trolly-mem-add', panel), 'click', () => { const t = $('#trolly-mem-text', panel); const v = t.value.trim(); if (!v) return; mvAdd(v, { source: 'manual' }); t.value = ''; renderMem(); toast('Memory saved', 'ok'); });
    on($('#trolly-mem-export', panel), 'click', () => {
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), items: mvLoad() }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'trolly-memory-vault.json'; a.click(); URL.revokeObjectURL(a.href);
    });
    on($('#trolly-mem-clear', panel), 'click', () => { mvSave([]); renderMem(); toast('Memory vault cleared', 'ok'); });

    // Story arcs
    on($('#trolly-arc-recap', panel), 'click', async () => {
      const title = $('#trolly-arc-title', panel).value.trim() || 'Untitled Arc';
      const notes = $('#trolly-arc-notes', panel).value.trim();
      const out = $('#trolly-arc-out', panel);
      out.textContent = 'Generating recap via local chat endpoint...';
      try {
        const mem = mvLoad().slice(0, 6).map(m => '- ' + m.text).join('\n');
        const messages = [
          { role: 'system', content: 'You write short, vivid "Previously on..." episode recap cards for an ongoing interactive story. Keep it punchy, 120-180 words, end with a cliffhanger line.' },
          { role: 'user', content: `Arc: ${title}\nSession notes:\n${notes || '(no notes)'}\nKnown memories:\n${mem || '(none)'}` }
        ];
        const res = await chatComplete(messages, { temperature: 0.7 });
        const recap = res.text.trim();
        out.textContent = recap + `\n\n— via ${res.via}`;
        const store = arcsLoad();
        store.episodes.unshift({ id: 'ep_' + Date.now(), arc: title, notes, recap, ts: new Date().toISOString(), via: res.via });
        arcsSave(store);
        mvAdd(`Story Arc "${title}" recap: ${recap.slice(0, 140)}…`, { source: 'story-arc' });
        toast('Recap generated (' + res.via + ')', 'ok');
      } catch (e) { out.textContent = 'Failed: ' + e.message; toast(e.message, 'error'); }
    });

    // Director mode
    on($('#trolly-dir-gen', panel), 'click', async () => {
      const prompt = $('#trolly-dir-prompt', panel).value.trim();
      const n = Math.max(1, Math.min(6, parseInt($('#trolly-dir-panels', panel).value, 10) || 1));
      const status = $('#trolly-dir-status', panel);
      const grid = $('#trolly-dir-grid', panel);
      if (!prompt) { toast('Enter a scene prompt', 'error'); return; }
      grid.innerHTML = ''; status.textContent = `Generating ${n} panel(s) via ${EP().imageBaseUrl || 'local image endpoint'}...`;
      const beats = n === 1 ? [''] : ['opening beat', 'rising action', 'close-up detail', 'turning point', 'climax', 'final frame'].slice(0, n);
      let okCount = 0;
      for (let i = 0; i < n; i++) {
        const p = beats[i] ? `${prompt}, storyboard panel ${i+1}/${n}, ${beats[i]}, consistent character and setting` : prompt;
        try {
          status.textContent = `Panel ${i+1}/${n}...`;
          const src = await generateImage(p, { n: 1 });
          const img = document.createElement('img'); img.className = 'trolly-panel-img'; img.alt = `Panel ${i+1}`; img.src = src;
          grid.appendChild(img); okCount++;
        } catch (e) {
          const d = document.createElement('div'); d.className = 'trolly-mem'; d.textContent = `Panel ${i+1} failed: ${e.message}`;
          grid.appendChild(d);
        }
      }
      status.textContent = `Done: ${okCount}/${n} panels.`;
      if (okCount) mvAdd(`Director Mode strip: "${prompt.slice(0,120)}" (${okCount} panels)`, { source: 'director-mode' });
      toast(okCount ? `Director Mode: ${okCount} panel(s)` : 'Image generation failed', okCount ? 'ok' : 'error');
    });

    // Crossover group chat
    on($('#trolly-xo-run', panel), 'click', async () => {
      const cast = $('#trolly-xo-cast', panel).value.split(',').map(s => s.trim()).filter(Boolean);
      const scene = $('#trolly-xo-scene', panel).value.trim();
      const jump = $('#trolly-xo-user', panel).value.trim();
      const out = $('#trolly-xo-out', panel);
      if (cast.length < 2) { toast('Add at least 2 cast members', 'error'); return; }
      out.textContent = 'Playing scene via local chat endpoint...';
      try {
        const mem = mvLoad().slice(0, 4).map(m => '- ' + m.text).join('\n');
        const messages = [
          { role: 'system', content: `You simulate a crossover group chat where the listed companions talk to EACH OTHER in character. Write 8-14 short turns total. Format each turn as "Name: ..." on its own line. Keep personalities distinct. ${jump ? 'The user jumps in mid-scene as "You" once.' : 'The user is only watching.'} End with a hook for what happens next.` },
          { role: 'user', content: `Cast: ${cast.join(', ')}\nScene: ${scene || 'A spontaneous hangout'}\n${jump ? 'User jumps in: ' + jump : 'User watches silently.'}\nRelevant memories:\n${mem || '(none)'}` }
        ];
        const res = await chatComplete(messages, { temperature: 0.9 });
        out.textContent = res.text.trim() + `\n\n— via ${res.via}`;
        mvAdd(`Crossover scene (${cast.join(', ')}): ${scene}`, { source: 'crossover' });
        toast('Crossover scene ready (' + res.via + ')', 'ok');
      } catch (e) { out.textContent = 'Failed: ' + e.message; toast(e.message, 'error'); }
    });

    // endpoint status
    const ep = EP();
    $('#trolly-endpoints', panel).innerHTML = `<strong>Local endpoints</strong><br>Chat: ${esc(ep.chatBaseUrl || '')}<br>Ollama: ${esc(ep.ollamaBaseUrl || '')}<br>Image: ${esc(ep.imageBaseUrl || '')}<br><span class="trolly-muted">Edit via localStorage key <code>trolly_config_override</code> or site/js/trolly-config.js</span>`;

    // initial apply
    applyVibeFilter();
  }

  function colorizeNames() {
    const palette = ['#ff2e88', '#ffd166', '#ff7ab6', '#ff4d4d', '#ffb347'];
    // tag obvious name elements non-destructively
    const candidates = document.querySelectorAll('.character-name, .companion-name, .name, [class*="character"] h3, [class*="companion"] h3, [class*="card"] .title');
    candidates.forEach((el, i) => {
      if (el.dataset.trollyNameColored) return;
      el.dataset.trollyNameColored = '1';
      el.style.color = palette[i % palette.length];
      el.style.textShadow = '0 0 10px rgba(255,46,136,.18)';
    });
  }

  function boot() {
    buildPanel();
    colorizeNames();
    // re-run name coloring as lazy content appears
    const mo = new MutationObserver(() => { clearTimeout(boot._t); boot._t = setTimeout(colorizeNames, 300); });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
