// Trolly.ai local integration config — edit endpoints to match your machine.
// Designed for local/private use: OmniRoute (router/agents), Ollama (local chat),
// and an OpenAI-compatible image endpoint (e.g. Uncensored Local Studio).
(function () {
  const cfg = {
    brand: { name: 'Trolly.ai', accentPink: '#ff2e88', accentYellow: '#ffd166', accentRed: '#ff4d4d' },
    endpoints: {
      // OpenAI-compatible chat/completions base (OmniRoute or compatible gateway)
      chatBaseUrl: 'http://127.0.0.1:20128/v1',
      chatModel: 'auto/free',
      // Fallback local chat (Ollama native generate/chat API base)
      ollamaBaseUrl: 'http://127.0.0.1:11434',
      ollamaModel: 'llama3.2',
      // OpenAI-compatible image generations endpoint base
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
    }
  };

  // Allow local overrides without editing committed defaults
  try {
    const raw = localStorage.getItem('trolly_config_override');
    if (raw) {
      const o = JSON.parse(raw);
      if (o && o.endpoints) Object.assign(cfg.endpoints, o.endpoints);
      if (o && o.features) Object.assign(cfg.features, o.features);
    }
  } catch (_) {}

  window.TROLLY_CONFIG = cfg;
})();
