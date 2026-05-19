import { FileText } from "lucide-react"
import { ThemeToggle } from "@/components/app/ThemeToggle"

export function ReportsPage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b bg-background/80 px-5 py-3 backdrop-blur md:px-7">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold md:text-2xl">Relatórios</h1>
            <p className="text-sm text-muted-foreground">Histórico de análises salvas em disco.</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center p-5 md:p-7">
        <div className="text-center text-muted-foreground">
          <FileText className="mx-auto mb-3 size-10 opacity-40" />
          <p className="text-sm font-medium">Nenhum relatório salvo ainda.</p>
          <p className="mt-1 text-xs">
            Execute uma análise pela CLI e salve o relatório para vê-lo aqui.
          </p>
        </div>
      </div>
    </>
  )
}
