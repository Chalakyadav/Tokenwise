const modelPricing = {
  "GPT-5.5": { input: 5, output: 30 },
  "GPT-5.4": { input: 2.5, output: 15 },
  "GPT-5.4 mini": { input: 0.75, output: 4.5 },

  "Claude Opus 5.5": { input: 4, output: 20 },
  "Claude Sonnet 5.5": { input: 2, output: 10 },
  "Claude Haiku 5.5": { input: 0.1, output: 0.5 },

  "Gemini 4 Argon": { input: 4, output: 20 },
  "Gemini 3.8 Flash": { input: 0.75, output: 3.75 },
  "Gemini 3.5 Flash-Lite": { input: 0.3, output: 2.5 },

  "Mistral Large 4": { input: 0.7, output: 2.1 },
  "Mistral Small 4": { input: 0.15, output: 0.6 },
  "Ministral 3": { input: 0.1, output: 0.1 },

  "DeepSeek V4 Pro": { input: 1.32, output: 3.96 },
  "DeepSeek V4 Flash": { input: 0.3, output: 1.2 },
  "DeepSeek V4.1 Flash": { input: 0.3, output: 1.2 },

  "GPT-OSS 20B": { input: 0.17, output: 0.36 },
  "GPT-OSS 120B": { input: 0.33, output: 0.71 },
  "Qwen 3.8 27B": { input: 0.8, output: 4 }
};

const modelTiers = {
  "GPT-5.5": "frontier",
  "GPT-5.4": "mid",
  "GPT-5.4 mini": "small",

  "Claude Opus 5.5": "frontier",
  "Claude Sonnet 5.5": "mid",
  "Claude Haiku 5.5": "small",

  "Gemini 4 Argon": "frontier",
  "Gemini 3.8 Flash": "mid",
  "Gemini 3.5 Flash-Lite": "small",

  "Mistral Large 4": "frontier",
  "Mistral Small 4": "mid",
  "Ministral 3": "small",

  "DeepSeek V4 Pro": "frontier",
  "DeepSeek V4 Flash": "mid",
  "DeepSeek V4.1 Flash": "small",

  "GPT-OSS 120B": "frontier",
  "GPT-OSS 20B": "mid",
  "Qwen 3.8 27B": "small"
};

module.exports = { modelPricing, modelTiers };