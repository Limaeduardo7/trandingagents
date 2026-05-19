import { BarChart3, Bot, FileText, Play, Settings, Shield } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const NAV_ITEMS = [
  { icon: BarChart3, label: "Dashboard",     to: "/",          exact: true },
  { icon: Play,      label: "Nova Análise",  to: "/analysis",  exact: false },
  { icon: FileText,  label: "Relatórios",    to: "/reports",   exact: false },
  { icon: Settings,  label: "Configurações", to: "/settings",  exact: false },
]

export function Sidebar({ configured }: { configured: boolean }) {
  const { pathname } = useLocation()

  return (
    <aside className="hidden border-r bg-card/80 p-4 backdrop-blur lg:block">
      <div className="mb-7 flex items-center gap-3 px-2">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Bot className="size-5" />
        </div>
        <div>
          <div className="text-sm font-semibold">TradingAgents</div>
          <div className="text-xs text-muted-foreground">Research console</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1" aria-label="Navegação principal">
        {NAV_ITEMS.map(({ icon: Icon, label, to, exact }) => {
          const isActive = exact ? pathname === to : pathname.startsWith(to)
          return (
            <Button
              key={to}
              variant={isActive ? "secondary" : "ghost"}
              className="justify-start"
              asChild
              aria-current={isActive ? "page" : undefined}
            >
              <NavLink to={to}>
                <Icon data-icon="inline-start" />
                {label}
              </NavLink>
            </Button>
          )
        })}
      </nav>

      <Card className="mt-7">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Shield className="size-4" />
            Deploy posture
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Frontend</span>
            <Badge variant="outline">Static</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>API keys</span>
            <Badge variant={configured ? "secondary" : "outline"}>
              {configured ? "Backend" : "Missing"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </aside>
  )
}
