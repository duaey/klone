"use client"

import { useState } from "react"
import {
  ArrowUpRight,
  Plus,
  Clapperboard,
  ImageIcon,
  ChevronDown,
  Sparkles,
  Volume2,
  RotateCcw,
} from "lucide-react"
import { cn } from "@/lib/utils"

const promptTabs = [
  "Video Generation",
  "Image Generation",
  "Elements",
  "Image to Video",
  "Transformation",
]

export function OmniStudio() {
  const [tab, setTab] = useState("Video Generation")
  const [prompt, setPrompt] = useState("")

  return (
    <div className="flex min-h-screen flex-col p-5 md:p-6">
      {/* header */}
      <button className="flex w-fit items-center gap-2 text-sm font-semibold text-foreground">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        User Guide
        <ArrowUpRight className="h-4 w-4 text-primary" />
      </button>

      {/* canvas */}
      <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-3xl border border-primary/15 frost-panel">
        <div
          aria-hidden
          className="absolute left-0 top-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 right-10 h-52 w-52 rounded-full bg-chart-2/20 blur-3xl"
        />
        <div className="relative flex flex-col items-center gap-3 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-background/40 text-primary">
            <Sparkles className="h-7 w-7" />
          </span>
          <p className="max-w-xs text-sm text-muted-foreground">
            Omni combines video, image and elements into one creative canvas.
          </p>
        </div>
      </div>

      {/* prompt bar */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-3">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {promptTabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "Video Generation" && <Clapperboard className="h-3.5 w-3.5" />}
              {t === "Image Generation" && <ImageIcon className="h-3.5 w-3.5" />}
              {t}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="flex items-start gap-3">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
            <Plus className="h-4 w-4" />
          </button>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={2}
            placeholder="Upload images, videos, or elements to generate with references. Type @ to reference uploaded media."
            className="flex-1 resize-none bg-transparent py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground">
            <span className="text-primary">VIDEO 3.0</span>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </button>
          <button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground">
            4K
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </button>
          <button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground">
            <Volume2 className="h-3.5 w-3.5 text-primary" />
            Native Audio
          </button>
          <button className="ml-auto flex items-center gap-2 rounded-full bg-primary px-7 py-2 text-sm font-semibold text-primary-foreground glow-primary transition-all hover:brightness-110">
            <Sparkles className="h-4 w-4" />
            Generate
          </button>
        </div>
      </div>
    </div>
  )
}
