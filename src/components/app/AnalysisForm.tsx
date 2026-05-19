import { Loader2, Play, SlidersHorizontal } from "lucide-react"
import { useEffect, useRef } from "react"
import type { AnalysisRequest } from "@/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MODEL_OPTIONS, getDefaultModels } from "@/lib/models"

const ANALYST_OPTIONS = [
  { value: "market",       label: "Market",       description: "Preço e indicadores" },
  { value: "news",         label: "News",         description: "Notícias e macro" },
  { value: "fundamentals", label: "Fundamentals", description: "Balanço e fundamentos" },
  { value: "social",       label: "Social",       description: "Sentimento público" },
]

type Props = {
  form: AnalysisRequest
  isSubmitting: boolean
  onChange: <K extends keyof AnalysisRequest>(key: K, value: AnalysisRequest[K]) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onToggleAnalyst: (value: string, checked: boolean) => void
}

export function AnalysisForm({ form, isSubmitting, onChange, onSubmit, onToggleAnalyst }: Props) {
  const providerModels = MODEL_OPTIONS[form.llm_provider]
  const onChangeRef    = useRef(onChange)
  onChangeRef.current  = onChange

  useEffect(() => {
    const defaults = getDefaultModels(form.llm_provider)
    onChangeRef.current("quick_think_llm", defaults.quick_think_llm)
    onChangeRef.current("deep_think_llm",  defaults.deep_think_llm)
  }, [form.llm_provider])

  return (
    <Card className="self-start">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SlidersHorizontal className="size-5" />
          Nova análise
        </CardTitle>
        <CardDescription>
          Configure o ativo, os agentes e o provedor que rodará no backend.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6" onSubmit={onSubmit}>
          <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="ticker">Ticker</FieldLabel>
                <Input
                  id="ticker"
                  value={form.ticker}
                  onChange={(e) => onChange("ticker", e.target.value)}
                  placeholder="NVDA"
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="trade-date">Data da análise</FieldLabel>
                <Input
                  id="trade-date"
                  type="date"
                  value={form.trade_date}
                  onChange={(e) => onChange("trade_date", e.target.value)}
                  required
                />
              </Field>

              <Field>
                <FieldLabel>Tipo de ativo</FieldLabel>
                <Select
                  value={form.asset_type}
                  onValueChange={(v) => onChange("asset_type", v as "stock" | "crypto")}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stock">Stock</SelectItem>
                    <SelectItem value="crypto">Crypto</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Provedor LLM</FieldLabel>
                <Select
                  value={form.llm_provider}
                  onValueChange={(v) => onChange("llm_provider", v)}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(MODEL_OPTIONS).map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="quick-model">Modelo rápido</FieldLabel>
                {providerModels ? (
                  <Select
                    value={form.quick_think_llm}
                    onValueChange={(v) => onChange("quick_think_llm", v)}
                  >
                    <SelectTrigger id="quick-model"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {providerModels.quick.map((m) => (
                        <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="quick-model"
                    value={form.quick_think_llm}
                    onChange={(e) => onChange("quick_think_llm", e.target.value)}
                  />
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="deep-model">Modelo profundo</FieldLabel>
                {providerModels ? (
                  <Select
                    value={form.deep_think_llm}
                    onValueChange={(v) => onChange("deep_think_llm", v)}
                  >
                    <SelectTrigger id="deep-model"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {providerModels.deep.map((m) => (
                        <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="deep-model"
                    value={form.deep_think_llm}
                    onChange={(e) => onChange("deep_think_llm", e.target.value)}
                  />
                )}
              </Field>

              <Field>
                <FieldLabel>Idioma</FieldLabel>
                <Select
                  value={form.output_language}
                  onValueChange={(v) => onChange("output_language", v)}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Portuguese", "English", "Spanish", "French", "German"].map((lang) => (
                      <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="depth">Profundidade</FieldLabel>
                <Input
                  id="depth"
                  type="number"
                  min={1}
                  max={5}
                  value={form.research_depth}
                  onChange={(e) => {
                    const v = Math.max(1, Math.min(5, Number(e.target.value)))
                    onChange("research_depth", v)
                  }}
                />
                <FieldDescription>Rodadas de debate e risco (1–5).</FieldDescription>
              </Field>
            </div>

            <FieldSet>
              <FieldLabel>Analistas</FieldLabel>
              <div className="grid gap-3 md:grid-cols-2">
                {ANALYST_OPTIONS.map((analyst) => (
                  <Field
                    key={analyst.value}
                    orientation="horizontal"
                    className="rounded-lg border bg-card p-3"
                  >
                    <Checkbox
                      id={`analyst-${analyst.value}`}
                      checked={form.analysts.includes(analyst.value)}
                      onCheckedChange={(checked) => onToggleAnalyst(analyst.value, checked === true)}
                    />
                    <div className="flex flex-col gap-0.5">
                      <FieldLabel htmlFor={`analyst-${analyst.value}`}>
                        {analyst.label}
                      </FieldLabel>
                      <FieldDescription>{analyst.description}</FieldDescription>
                    </div>
                  </Field>
                ))}
              </div>
              {form.analysts.length === 0 && (
                <p className="text-sm text-destructive" role="alert">
                  Selecione ao menos um analista.
                </p>
              )}
            </FieldSet>
          </FieldGroup>

          <Button type="submit" size="lg" disabled={isSubmitting || form.analysts.length === 0}>
            {isSubmitting
              ? <Loader2 data-icon="inline-start" className="animate-spin" />
              : <Play data-icon="inline-start" />
            }
            Rodar análise
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
