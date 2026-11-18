// Trolly.ai local integration config - edit endpoints to match your machine.
// Designed for local/private use: OmniRoute (router/agents), Ollama (local chat),
// and an OpenAI-compatible image endpoint (Uncensored Local Studio on 42043).
(function () {
  const cfg = {
    brand: { name: 'Trolly.ai', accentPink: '#ff2e88', accentYellow: '#ffd166', accentRed: '#ff4d4d' },
    endpoints: {
      // OpenAI-compatible chat/completions base (OmniRoute). Requires Bearer token (any non-empty works locally).
      chatBaseUrl: 'http://192.168.0.8:20128/v1',
      chatModel: 'auto',
      chatApiKey: 'omniroute',
      // Fallback local chat (Ollama native generate/chat API base) - no auth needed
      ollamaBaseUrl: 'http://127.0.0.1:11434',
      ollamaModel: 'eve-cpu:latest',
      // OpenAI-compatible image generations endpoint base (Uncensored Local Studio)
      imageBaseUrl: 'http://127.0.0.1:42043',
      imageModel: 'default',
    },
    ports: {
      site: 4317,
      omniroute: 20128,
      ollama: 11434,
      studioImage: 42043,
      pandaRouter: 48710,
    },
    features: {
      vibeMixer: true,
      memoryVault: true,
      storyArcs: true,
      directorMode: true,
      crossoverChats: true,
    },
    safety: {
      // Always-on locked negatives (judge-before-show floor) - merged from trolly-agent safety-gate
      lockedNegative: 'nsfw censored blurred, out of frame, cut off, cropped, deformed, mutated, disfigured, malformed limbs, extra fingers, extra hands, broken fingers, fused fingers, missing fingers, extra limbs, asymmetrical eyes, bad anatomy, bad hands, blurry, jpeg artifacts, low quality, watermark, text, logo, signature',
      // NSFW/SFW content mode: 'sfw' | 'nsfw' (adult, 21+ verified)
      contentMode: 'nsfw',
    }
  };

  try {
    const raw = localStorage.getItem('trolly_config_override');
    if (raw) {
      const o = JSON.parse(raw);
      if (o && o.endpoints) Object.assign(cfg.endpoints, o.endpoints);
      if (o && o.features) Object.assign(cfg.features, o.features);
      if (o && o.safety) Object.assign(cfg.safety, o.safety);
    }
  } catch (_) {}

  window.TROLLY_CONFIG = cfg;
})();


Now update chatComplete in trolly-upgrades.js to send Authorization header and use chatApiKey. Also update generateImage to merge lockedNegative. Let me edit.<|end|><|start|>start <|constrain|>xml<|message|><rfl:parameter name="command">
cd "C:\Users\joshl\remakes\selira-ai"; node -e "
const fs=require('fs');
const p='site/js/trolly-upgrades.js';
let s=fs.readFileSync(p,'utf8');

// 1. chatComplete: add Authorization header for OmniRoute
s = s.replace(
  \"body: JSON.stringify({ model: opts.model || ep.chatModel || 'auto/free', messages, temperature: opts.temperature ?? 0.8, stream: false })\n      });\",
  \"body: JSON.stringify({ model: opts.model || ep.chatModel || 'auto', messages, temperature: opts.temperature ?? 0.8, stream: false })\n      }, { headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (ep.chatApiKey || 'omniroute') } })\"
);
// fix fetch signature: original was fetch(url, {method, headers, body}); we changed to fetch(url, {...}, {headers}) which is wrong. Revert approach: instead inject Authorization into the existing headers object.
s = s.replace(
  \"        body: JSON.stringify({ model: opts.model || ep.chatModel || 'auto', messages, temperature: opts.temperature ?? 0.8, stream: false })\\n      }, { headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (ep.chatApiKey || 'omniroute') } })\",
  \"        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (ep.chatApiKey || 'omniroute') },\\n        body: JSON.stringify({ model: opts.model || ep.chatModel || 'auto', messages, temperature: opts.temperature ?? 0.8, stream: false })\"
);

// 2. Ollama fallback model default
s = s.replace(\"model: ep.ollamaModel || 'llama3.2'\", \"model: ep.ollamaModel || 'eve-cpu:latest'\");
// ollama chat body: add no auth (already none)

// 3. generateImage: merge lockedNegative into negative_prompt
s = s.replace(
  \"      negative_prompt: opts.negative_prompt || 'blurry, low quality, watermark, deformed',\",
  \"      negative_prompt: [opts.negative_prompt || '', (window.TROLLY_CONFIG && window.TROLLY_CONFIG.safety && window.TROLLY_CONFIG.safety.lockedNegative) || ''].filter(Boolean).join(', '),\"
);

fs.writeFileSync(p,s,'utf8');
console.log('patched');
"