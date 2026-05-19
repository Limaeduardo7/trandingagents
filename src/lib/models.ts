export type ModelOption = { value: string; label: string }

export const MODEL_OPTIONS: Record<string, { quick: ModelOption[]; deep: ModelOption[] }> = {
  openai: {
    quick: [
      { value: "gpt-4o-mini",     label: "GPT-4o mini" },
      { value: "o4-mini",         label: "o4-mini" },
    ],
    deep: [
      { value: "gpt-4o",          label: "GPT-4o" },
      { value: "o3",              label: "o3" },
      { value: "o4-mini",         label: "o4-mini" },
    ],
  },
  anthropic: {
    quick: [
      { value: "claude-haiku-4-5-20251001", label: "Claude Haiku 4.5" },
      { value: "claude-sonnet-4-6",         label: "Claude Sonnet 4.6" },
    ],
    deep: [
      { value: "claude-sonnet-4-6",  label: "Claude Sonnet 4.6" },
      { value: "claude-opus-4-7",    label: "Claude Opus 4.7" },
    ],
  },
  google: {
    quick: [
      { value: "gemini-2.0-flash",   label: "Gemini 2.0 Flash" },
      { value: "gemini-2.5-flash",   label: "Gemini 2.5 Flash" },
    ],
    deep: [
      { value: "gemini-2.5-pro",     label: "Gemini 2.5 Pro" },
      { value: "gemini-2.5-flash",   label: "Gemini 2.5 Flash" },
    ],
  },
  deepseek: {
    quick: [
      { value: "deepseek-chat",      label: "DeepSeek Chat" },
    ],
    deep: [
      { value: "deepseek-reasoner",  label: "DeepSeek Reasoner" },
    ],
  },
  xai: {
    quick: [
      { value: "grok-2",             label: "Grok 2" },
      { value: "grok-3-mini",        label: "Grok 3 Mini" },
    ],
    deep: [
      { value: "grok-3",             label: "Grok 3" },
    ],
  },
  openrouter: {
    quick: [
      { value: "meta-llama/llama-3.1-8b-instruct", label: "Llama 3.1 8B" },
      { value: "anthropic/claude-haiku-4-5",        label: "Claude Haiku 4.5" },
    ],
    deep: [
      { value: "openai/gpt-4o",                    label: "GPT-4o" },
      { value: "anthropic/claude-opus-4",          label: "Claude Opus 4" },
    ],
  },
}

export function getDefaultModels(provider: string): { quick_think_llm: string; deep_think_llm: string } {
  const opts = MODEL_OPTIONS[provider]
  if (!opts) return { quick_think_llm: "", deep_think_llm: "" }
  return {
    quick_think_llm: opts.quick[0]?.value ?? "",
    deep_think_llm:  opts.deep[0]?.value ?? "",
  }
}
