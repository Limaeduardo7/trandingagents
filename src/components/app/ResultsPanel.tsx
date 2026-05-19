import { Bot, Sparkles } from "lucide-react"
import type { AnalysisJob } from "@/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Metric } from "./Metric"
import { ReportCollection } from "./ReportCollection"
import { ReportText } from "./ReportText"

export function ResultsPanel({ job }: { job: AnalysisJob | null }) {
  const result = job?.result

  return (
    <Card className="min-h-[440px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="size-5" />
          Resultado
        </CardTitle>
        <CardDescription>
          Decisão, plano e relatórios gerados pelo framework.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-6 text-center">
            <Bot className="size-9 text-muted-foreground" />
            <p className="max-w-[260px] text-balance text-sm text-muted-foreground">
              Rode uma análise para preencher recomendação, plano de investimento, debates e risco.
            </p>
          </div>
        ) : (
          <Tabs defaultValue="decision" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="decision">Decisão</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="debate">Debate</TabsTrigger>
              <TabsTrigger value="risk">Risco</TabsTrigger>
            </TabsList>

            <TabsContent value="decision" className="mt-4 flex flex-col gap-4">
              <div className="grid gap-3 md:grid-cols-3">
                <Metric label="Ticker"  value={result.ticker      ?? "-"} />
                <Metric label="Data"    value={result.trade_date  ?? "-"} />
                <Metric label="Duração" value={`${result.duration_seconds ?? "-"}s`} />
              </div>
              <ReportText title="Sinal processado"     value={result.decision} />
              <ReportText title="Decisão final"        value={result.final_trade_decision} />
              <ReportText
                title="Plano de investimento"
                value={result.investment_plan ?? result.trader_investment_plan}
              />
            </TabsContent>

            <TabsContent value="reports" className="mt-4">
              <ReportCollection data={result.reports} />
            </TabsContent>
            <TabsContent value="debate" className="mt-4">
              <ReportCollection data={result.debate} />
            </TabsContent>
            <TabsContent value="risk" className="mt-4">
              <ReportCollection data={result.risk} />
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  )
}
