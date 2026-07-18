import { Sparkles } from "lucide-react"

export function AssetsPanel({
  title = "Sign in to view your assets",
}: {
  title?: string
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8">
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 rounded-full bg-primary/20 blur-2xl"
        />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/25 frost-panel text-primary">
          <Sparkles className="h-8 w-8" />
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{title}</p>
      <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground glow-primary transition-all hover:brightness-110">
        One-click Sign In
      </button>
    </div>
  )
}
