import { useCallback, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { getAnalysis, type AnalysisJob } from "@/api"

export function useAnalysisJob() {
  const [job, setJobState] = useState<AnalysisJob | null>(null)
  const errorCountRef = useRef(0)
  const timerRef      = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const abortRef      = useRef<AbortController | null>(null)

  const cancelPoll = useCallback(() => {
    clearTimeout(timerRef.current)
    abortRef.current?.abort()
  }, [])

  const schedulePoll = useCallback((jobId: string) => {
    cancelPoll()
    abortRef.current = new AbortController()
    const delay = Math.min(2_500 * 1.5 ** errorCountRef.current, 30_000)

    timerRef.current = setTimeout(async () => {
      try {
        const updated = await getAnalysis(jobId, { signal: abortRef.current!.signal })
        errorCountRef.current = 0
        setJobState(updated)
        if (updated.status !== "completed" && updated.status !== "failed") {
          schedulePoll(jobId)
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return
        errorCountRef.current++
        if (errorCountRef.current === 1) {
          toast.error(err instanceof Error ? err.message : "Erro ao atualizar análise")
        }
        schedulePoll(jobId)
      }
    }, delay)
  }, [cancelPoll])

  const setJob = useCallback((newJob: AnalysisJob | null) => {
    cancelPoll()
    errorCountRef.current = 0
    setJobState(newJob)
    if (newJob && newJob.status !== "completed" && newJob.status !== "failed") {
      schedulePoll(newJob.id)
    }
  }, [cancelPoll, schedulePoll])

  useEffect(() => cancelPoll, [cancelPoll])

  return [job, setJob] as const
}
