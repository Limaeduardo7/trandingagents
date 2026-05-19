import { Settings } from "lucide-react"
import { ThemeToggle } from "@/components/app/ThemeToggle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function SettingsPage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b bg-background/80 px-5 py-3 backdrop-blur md:px-7">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold md:text-2xl">Configurações</h1>
            <p className="text-sm text-muted-foreground">Preferências do console web.</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="p-5 md:p-7">
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Settings className="size-4" />
              Configurações futuras
            </CardTitle>
            <CardDescription>
              Gerenciamento de chaves de API, URL do backend e preferências serão configuráveis aqui.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Por ora, configure a URL da API via variável de ambiente{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">VITE_API_BASE_URL</code>{" "}
            no arquivo <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">.env.local</code>.
          </CardContent>
        </Card>
      </div>
    </>
  )
}
