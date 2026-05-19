import { ReportText } from "./ReportText"

export function ReportCollection({ data }: { data?: Record<string, string | undefined> }) {
  const entries = Object.entries(data ?? {}).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  )

  if (entries.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        Sem conteúdo.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {entries.map(([key, value]) => (
        <ReportText key={key} title={key} value={value} />
      ))}
    </div>
  )
}
