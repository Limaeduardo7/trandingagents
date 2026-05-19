import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"
import { createAnalysis, getHealth, type AnalysisRequest } from "@/api"
import { AnalysisForm } from "@/components/app/AnalysisForm"
import { ResultsPanel } from "@/components/app/ResultsPanel"
import { RunStatus } from "@/components/app/RunStatus"
import { ThemeToggle } from "@/components/app/ThemeToggle"
import { Badge } from "@/components/ui/badge"
import { useAnalysisJob } from "@/hooks/useAnalysisJob"
import { getDefaultModels } from "@/lib/models"

const INITIAL_FORM: AnalysisRequest = {
  ticker:          "NVDA",
  trade_date:      new Date().toISOString().slice(0, 10),
  asset_type:      "stock",
  llm_provider:    "openai",
  output_language: "Portuguese",
  research_depth:  1,
  analysts:        ["market", "news", "fundamentals"],
  ...getDefaultModels("openai"),
}

type Props = { onProviderChange?: (provider: string) => void }

export function AnalysisPage({ onProviderChange }: Props) {
  const [form, setForm]           = useState<AnalysisRequest>(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [providerHealth, setProviderHealth] = useState<Record<string, boolean>>({})
  const [job, setJob] = useAnalysisJob()

  useEffect(() => {
    getHealth()
      .then((h) => setProviderHealth(h.configured_providers))
      .catch(() => setProviderHealth({}))
  }, [])

  const update = useCallback(<K extends keyof AnalysisRequest>(key: K, value: AnalysisRequest[K]) => {
    setForm((cur) => {
      const next = { ...cur, [key]: value }
      if (key === "llm_provider") onProviderChange?.(value as string)
      return next
    })
  }, [onProviderChange])

  const toggleAnalyst = useCallback((value: string, checked: boolean) => {
    setForm((cur) => {
      const analysts = checked
        ? Array.from(new Set([...cur.analysts, value]))
        : cur.analysts.filter((a) => a !== value)
      return { ...cur, analysts }
    })
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      const created = await createAnalysis({
        ...form,
        ticker: form.ticker.trim().toUpperCase(),
      })
      setJob(created)
      toast.success("Análise enviada para o backend")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha ao criar análise")
    } finally {
      setIsSubmitting(false)
    }
  }

  const providerOk = providerHealth[form.llm_provider]

  return (
    <>
      <header className="sticky top-0 z-20 border-b bg-background/80 px-5 py-3 backdrop-blur md:px-7">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-normal md:text-2xl">
              TradingAgents Studio
            </h1>
            <p className="text-sm text-muted-foreground">
              Console web para executar pesquisa multiagente com backend seguro.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={providerOk ? "secondary" : "outline"}>
              {providerOk ? "Provider configurado" : "Provider sem chave"}
            </Badge>
            <Badge variant="outline">
              API: {import.meta.env.VITE_API_BASE_URL ?? "localhost:8000"}
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="grid flex-1 gap-5 p-5 md:p-7 xl:grid-cols-[minmax(0,640px)_minmax(420px,1fr)]">
        <AnalysisForm
          form={form}
          isSubmitting={isSubmitting}
          onChange={update}
          onSubmit={handleSubmit}
          onToggleAnalyst={toggleAnalyst}
        />
        <div className="flex min-w-0 flex-col gap-5">
          <RunStatus job={job} />
          <ResultsPanel job={job} />
        </div>
      </div>
    </>
  )
}
