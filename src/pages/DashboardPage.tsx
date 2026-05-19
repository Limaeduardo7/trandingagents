import { Activity, BarChart3, Bot, TrendingUp } from "lucide-react"
import { Link } from "react-router-dom"
import { ThemeToggle } from "@/components/app/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const PIPELINE_STAGES = [
  { label: "I. Analistas",   desc: "Market, News, Fundamentals, Social em paralelo" },
  { label: "II. Pesquisa",   desc: "Bull vs Bear debate rounds" },
  { label: "III. Trader",    desc: "Plano de investimento consolidado" },
  { label: "IV. Risco",      desc: "Análise conservadora, agressiva e neutra" },
  { label: "V. Portfólio",   desc: "Decisão final do portfolio manager" },
]

export function DashboardPage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b bg-background/80 px-5 py-3 backdrop-blur md:px-7">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold md:text-2xl">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Visão geral do framework TradingAgents.</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="p-5 md:p-7">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="size-5" />
                Pipeline multiagente
              </CardTitle>
              <CardDescription>
                5 fases em sequência, cada uma com LLMs especializados.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-3">
                {PIPELINE_STAGES.map((stage, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    <div>
                      <div className="text-sm font-medium">{stage.label}</div>
                      <div className="text-xs text-muted-foreground">{stage.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-5">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bot className="size-4" />
                  Framework
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Baseado em LangGraph com suporte a OpenAI, Anthropic, Google, DeepSeek, xAI e OpenRouter.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <TrendingUp className="size-4" />
                  Nova análise
                </CardTitle>
                <CardDescription>Execute agora com o seu provedor LLM.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/analysis">
                    <BarChart3 data-icon="inline-start" />
                    Iniciar análise
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
