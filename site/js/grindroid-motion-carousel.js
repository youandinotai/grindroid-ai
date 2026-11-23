/* GrinDroid motion carousel - scroll zoom features + circle motion cards.
   Vanilla JS/CSS (React-motion style feel) so it works on the static site. */
(function () {
  'use strict';
  if (window.__grindroidMotionCarousel) return;
  window.__grindroidMotionCarousel = true;

  const MP4 = [
    '/_remake/media/clip-0010608a.mp4','/_remake/media/clip-02693fbe.mp4','/_remake/media/clip-0683e83e.mp4',
    '/_remake/media/clip-09dffa9a.mp4','/_remake/media/clip-15b7f95a.mp4','/_remake/media/clip-1b383c76.mp4',
    '/_remake/media/clip-1ed4fde6.mp4','/_remake/media/clip-307059a2.mp4','/_remake/media/clip-33194b16.mp4',
    '/_remake/media/clip-351070f6.mp4','/_remake/media/clip-38e68556.mp4','/_remake/media/clip-3a470096.mp4'
  ];
  const pick = (i) => MP4[i % MP4.length];

  const FEATURES = [
    { kicker:'Live Chat', title:'Real characters, real-time replies', desc:'Click any companion and drop straight into a working local chat. Persona, scene, memory, and NSFW controls stay in character.', media:[pick(0),pick(1),pick(2)], color:'#ff2e88' },
    { kicker:'Create', title:'Create your own companion', desc:'Build a custom character with name, age, persona, avatar, and vibe. Save it locally and open chat instantly.', media:[pick(3),pick(4),pick(5)], color:'#a855f7' },
    { kicker:'Generate', title:'Generate images on your machine', desc:'Local ComfyUI/DirectML generation with character selection, prompts, and SOW lorebooks loaded.', media:[pick(6),pick(7),pick(8)], color:'#f59e0b' },
    { kicker:'SOW Lorebooks', title:'Lorebooks that actually drive the scene', desc:'SOW cards and lorebooks are wired into session/chat context so characters feel grounded, not generic.', media:[pick(9),pick(10),pick(11)], color:'#22c55e' },
  ];

  const css = `
  .gm-wrap{position:relative;margin:24px 0 10px;padding:0 16px 24px;overflow:clip}
  .gm-head{max-width:1200px;margin:0 auto 18px;display:flex;align-items:end;justify-content:space-between;gap:16px}
  .gm-eyebrow{font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#ff5aa2;margin-bottom:8px}
  .gm-title{font-family:"Playfair Display",Georgia,serif;font-size:clamp(32px,5vw,58px);line-height:.98;margin:0;color:#fff7fa;max-width:760px}
  .gm-sub{color:#b9a7c6;max-width:520px;font-size:15px;line-height:1.6;margin:0}
  .gm-track{max-width:1200px;margin:0 auto;display:grid;gap:22px}
  .gm-card{display:grid;grid-template-columns:1.1fr .9fr;gap:22px;align-items:center;background:rgba(28,18,35,.72);border:1px solid rgba(255,255,255,.08);border-radius:28px;padding:22px;backdrop-filter:blur(10px);transform:scale(.92) translateY(40px);opacity:.45;transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .7s ease,box-shadow .7s ease;box-shadow:0 10px 40px rgba(0,0,0,.18)}
  .gm-card.in{transform:scale(1) translateY(0);opacity:1;box-shadow:0 24px 80px rgba(0,0,0,.32)}
  .gm-card:nth-child(even){grid-template-columns:.9fr 1.1fr}
  .gm-card:nth-child(even) .gm-copy{order:2}
  .gm-kicker{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:.04em;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#fff}
  .gm-dot{width:8px;height:8px;border-radius:50%;background:var(--c);box-shadow:0 0 14px var(--c)}
  .gm-card h3{font-family:"Playfair Display",Georgia,serif;font-size:clamp(28px,3.4vw,44px);line-height:1.05;margin:14px 0 12px;color:#fff7fa}
  .gm-card p{margin:0;color:#cdbfd8;font-size:15px;line-height:1.7;max-width:560px}
  .gm-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  .gm-btn{display:inline-flex;align-items:center;justify-content:center;padding:11px 16px;border-radius:12px;font-weight:800;font-size:14px;text-decoration:none;border:1px solid rgba(255,255,255,.12);color:#fff;background:rgba(255,255,255,.04)}
  .gm-btn.primary{background:linear-gradient(135deg,#ff2e88,#ff4d6d);border-color:transparent}
  .gm-media{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:center}
  .gm-orb{position:relative;aspect-ratio:1/1;border-radius:50%;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:#120a18;box-shadow:0 10px 30px rgba(0,0,0,.25);transform:scale(.96);transition:transform .5s ease}
  .gm-card.in .gm-orb{transform:scale(1)}
  .gm-card.in .gm-orb:nth-child(2){transform:scale(1.08);z-index:2}
  .gm-orb video,.gm-orb img{width:100%;height:100%;object-fit:cover;display:block}
  .gm-orb::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08), inset 0 -30px 60px rgba(11,7,16,.35);pointer-events:none}
  .gm-badge{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:rgba(11,7,16,.55);border:1px solid rgba(255,255,255,.14);padding:4px 8px;border-radius:999px;backdrop-filter:blur(6px)}
  .gm-bottom{max-width:1200px;margin:26px auto 0;padding:28px;border-radius:30px;border:1px solid rgba(255,46,136,.2);background:radial-gradient(600px 200px at 50% 0%,rgba(255,46,136,.18),transparent 70%),rgba(28,18,35,.72);text-align:center}
  .gm-circles{display:flex;justify-content:center;gap:14px;margin:0 0 18px;flex-wrap:wrap}
  .gm-circles span{width:64px;height:64px;border-radius:50%;overflow:hidden;border:2px solid rgba(255,46,136,.45);display:block;background:#120a18}
  .gm-circles video,.gm-circles img{width:100%;height:100%;object-fit:cover;display:block}
  .gm-bottom h2{font-family:"Playfair Display",Georgia,serif;font-size:clamp(34px,5vw,64px);margin:0;color:#fff7fa;line-height:.95}
  .gm-bottom p{color:#cdbfd8;margin:12px auto 0;max-width:720px;font-size:15px;line-height:1.7}
  .gm-bottom a.brand{color:#ff5aa2;text-decoration:none;font-weight:800}
  @media(max-width:900px){.gm-card,.gm-card:nth-child(even){grid-template-columns:1fr}.gm-card:nth-child(even) .gm-copy{order:0}.gm-media{max-width:560px}}
  @media(max-width:560px){.gm-wrap{padding:0 12px 20px}.gm-card{padding:16px;border-radius:22px}.gm-circles span{width:52px;height:52px}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function orb(src, label) {
    const wrap = document.createElement('div');
    wrap.className = 'gm-orb';
    const v = document.createElement('video');
    v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
    v.setAttribute('webkit-playsinline','');
    wrap.appendChild(v);
    const b = document.createElement('span'); b.className = 'gm-badge'; b.textContent = label;
    wrap.appendChild(b);
    return wrap;
  }

  function card(f, i) {
    const el = document.createElement('section');
    el.className = 'gm-card';
    el.style.setProperty('--c', f.color);
    const copy = document.createElement('div');
    copy.className = 'gm-copy';
    copy.innerHTML = `
      <div class="gm-kicker"><span class="gm-dot"></span>${f.kicker}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <div class="gm-actions">
        <a class="gm-btn primary" href="${i===1?'/create':i===2?'/generate':'/live/?char=mia-reyes-24&name=Mia%20Reyes&age=24&nsfw=true&avatar=%2Fimages%2Favatars%2Fmia-reyes-24.png%3Fv%3D2'}">${i===1?'Create yours':i===2?'Generate now':'Start chat'}</a>
        <a class="gm-btn" href="/generate/">See generation</a>
      </div>`;
    const media = document.createElement('div');
    media.className = 'gm-media';
    ['Motion','Scene','Preview'].forEach((lab,idx)=>media.appendChild(orb(f.media[idx], lab)));
    el.appendChild(copy); el.appendChild(media);
    return el;
  }

  function mount() {
    const anchor = document.getElementById('charactersGrid') || document.querySelector('.characters-grid') || document.querySelector('main');
    if (!anchor || document.getElementById('gmWrap')) return;
    const wrap = document.createElement('div');
    wrap.id = 'gmWrap'; wrap.className = 'gm-wrap';
    wrap.innerHTML = `
      <div class="gm-head">
        <div><div class="gm-eyebrow">GrinDroid Motion</div><h2 class="gm-title">Not a wall of cards. A living circle of motion.</h2></div>
        <p class="gm-sub">Scroll to zoom through features, previews, and real motion. Each circle carries video energy — not just another static square.</p>
      </div>`;
    const track = document.createElement('div'); track.className = 'gm-track';
    FEATURES.forEach((f,i)=>track.appendChild(card(f,i)));
    wrap.appendChild(track);

    const bottom = document.createElement('div');
    bottom.className = 'gm-bottom';
    bottom.innerHTML = `
      <div class="gm-circles">${MP4.slice(0,6).map(src=>`<span><video src="${src}" muted loop playsinline preload="metadata"></video></span>`).join('')}</div>
      <h2>Circle’s Grins Not Sins</h2>
      <p>Built for playful, consenting adult AI companionship — motion, chat, creation, and generation in one circle. Visit <a class="brand" href="https://youandinotai.com" target="_blank" rel="noopener">youandinotai.com</a> for the wider GrinDroid / YouAndINotAI universe.</p>`;
    wrap.appendChild(bottom);

    anchor.parentNode.insertBefore(wrap, anchor);

    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('in'); else e.target.classList.remove('in');
        e.target.querySelectorAll('video').forEach(v=>{ if(e.isIntersecting) v.play().catch(()=>{}); else v.pause(); });
      });
    },{threshold:0.25});
    wrap.querySelectorAll('.gm-card, .gm-bottom').forEach(el=>io.observe(el));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  setTimeout(mount, 800); setTimeout(mount, 2000);
})();
