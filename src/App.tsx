import { useState } from "react"
import { HashRouter, Route, Routes } from "react-router-dom"
import { useTheme } from "next-themes"
import { DotGrid } from "@/components/react-bits/dot-grid"
import { Sidebar } from "@/components/app/Sidebar"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { AnalysisPage } from "@/pages/AnalysisPage"
import { DashboardPage } from "@/pages/DashboardPage"
import { ReportsPage } from "@/pages/ReportsPage"
import { SettingsPage } from "@/pages/SettingsPage"

function AppShell() {
  const { resolvedTheme } = useTheme()
  const [selectedProvider, setSelectedProvider] = useState("openai")

  const isDark     = resolvedTheme === "dark"
  const dotColor   = isDark ? "rgba(148, 163, 184, 0.08)"  : "rgba(15, 23, 42, 0.12)"
  const activeColor= isDark ? "rgba(34, 211, 238, 0.45)"   : "rgba(20, 184, 166, 0.42)"

  return (
    <main className="relative min-h-svh overflow-hidden bg-background text-foreground">
      <DotGrid
        className="pointer-events-auto fixed inset-0 h-full w-full opacity-70"
        dotColor={dotColor}
        activeColor={activeColor}
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-background/72 to-background/94" />

      <div className="relative grid min-h-svh grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]">
        <Sidebar configured={selectedProvider !== ""} />

        <section
          id="main-content"
          className="flex min-w-0 flex-col"
          aria-label="Conteúdo principal"
        >
          <Routes>
            <Route path="/"         element={<DashboardPage />} />
            <Route path="/analysis" element={<AnalysisPage onProviderChange={setSelectedProvider} />} />
            <Route path="/reports"  element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </section>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <HashRouter>
      <TooltipProvider>
        <AppShell />
        <Toaster position="top-right" />
      </TooltipProvider>
    </HashRouter>
  )
}
