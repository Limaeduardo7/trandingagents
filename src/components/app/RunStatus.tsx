import { Activity, CheckCircle2, CircleAlert, Clock3, Loader2 } from "lucide-react"
import type { AnalysisJob } from "@/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { StatusBadge } from "./StatusBadge"

const PLACEHOLDER_EVENTS = [
  { time: "", label: "Aguardando configuração", status: "queued" },
  { time: "", label: "TradingAgents graph",      status: "queued" },
  { time: "", label: "Relatório final",          status: "queued" },
]

function EventIcon({ status }: { status: string }) {
  if (status === "failed")    return <CircleAlert className="size-4 text-destructive" />
  if (status === "completed") return <CheckCircle2 className="size-4 text-primary" />
  if (status === "running")   return <Loader2 className="size-4 animate-spin text-primary" />
  return <Clock3 className="size-4 text-muted-foreground" />
}

export function RunStatus({ job }: { job: AnalysisJob | null }) {
  const events = job?.events?.length ? job.events : PLACEHOLDER_EVENTS
  const isRunning = job?.status === "running" || job?.status === "queued"
  const progressValue =
    !job                                                     ? 0
    : job.status === "completed" || job.status === "failed"  ? 100
    : 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="size-5" />
              Execução
            </CardTitle>
            <CardDescription>
              {job
                ? `${job.request.ticker} · ${job.request.trade_date}`
                : "O progresso aparece aqui depois do envio."
              }
            </CardDescription>
          </div>
          <StatusBadge status={job?.status ?? "queued"} />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Progress
          value={isRunning ? undefined : progressValue}
          indeterminate={isRunning}
          aria-label="Progresso da análise"
        />

        <div className="flex flex-col gap-3">
          {events.map((event, index) => (
            <div key={`${event.label}-${index}`} className="flex items-start gap-3">
              <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border bg-background">
                <EventIcon status={event.status} />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium">{event.label}</div>
                <div className="text-xs text-muted-foreground">
                  {event.time || "não iniciado"}
                </div>
              </div>
            </div>
          ))}
        </div>

        {job?.error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
            {job.error}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
