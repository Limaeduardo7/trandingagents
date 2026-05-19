import type { AnalysisJob } from "@/api"
import { Badge } from "@/components/ui/badge"

export function StatusBadge({ status }: { status: AnalysisJob["status"] | "queued" }) {
  switch (status) {
    case "completed": return <Badge variant="secondary">Concluído</Badge>
    case "failed":    return <Badge variant="destructive">Falhou</Badge>
    case "running":   return <Badge variant="outline">Rodando</Badge>
    default:          return <Badge variant="outline">Na fila</Badge>
  }
}
