export type AnalysisStatus = "queued" | "running" | "completed" | "failed"

export type AnalysisRequest = {
  ticker: string
  trade_date: string
  asset_type: "stock" | "crypto"
  llm_provider: string
  quick_think_llm: string
  deep_think_llm: string
  output_language: string
  research_depth: number
  analysts: string[]
}

export type AnalysisJob = {
  id: string
  status: AnalysisStatus
  created_at: string
  updated_at: string
  request: AnalysisRequest
  events: Array<{ time: string; label: string; status: string }>
  result?: {
    ticker?: string
    trade_date?: string
    decision?: string
    final_trade_decision?: string
    investment_plan?: string
    trader_investment_plan?: string
    reports?: Record<string, string | undefined>
    debate?: Record<string, string | undefined>
    risk?: Record<string, string | undefined>
    duration_seconds?: number
  } | null
  error?: string | null
}

export type HealthResponse = {
  ok: boolean
  configured_providers: Record<string, boolean>
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000"

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.detail ?? `Request failed with ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function getHealth() {
  return request<HealthResponse>("/api/health")
}

export function createAnalysis(payload: AnalysisRequest) {
  return request<AnalysisJob>("/api/analyses", { method: "POST", body: JSON.stringify(payload) })
}

export function getAnalysis(id: string, options?: { signal?: AbortSignal }) {
  return request<AnalysisJob>(`/api/analyses/${id}`, { signal: options?.signal })
}
