import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

export function ReportText({ title, value }: { title: string; value?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Badge variant="outline">{title}</Badge>
        <Separator className="flex-1" />
      </div>
      <Textarea
        readOnly
        aria-readonly
        value={value ?? ""}
        className="min-h-32 resize-y bg-background/80 text-sm leading-6"
      />
    </div>
  )
}
