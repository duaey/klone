"use client"

import { useState } from "react"
import {
  ChevronDown,
  ImagePlus,
  History,
  Sparkles,
  Volume2,
  Settings2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const modes = [
  "Image Generation",
  "Video Generation",
  "Motion Control",
  "Avatar",
]

export function GenerateStudio() {
  const [mode, setMode] = useState("Video Generation")
  const [prompt, setPrompt] = useState("")
  const [multiShot, setMultiShot] = useState(true)

  return (
    <div className="flex flex-col gap-5">
      {/* Mode tabs */}
      <div className="flex flex-wrap items-center gap-5 border-b border-border pb-3">
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "relative text-sm font-semibold transition-colors",
              mode === m
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {m}
            {mode === m && (
              <span className="absolute -bottom-3 left-0 h-0.5 w-full rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Model selector */}
      <button className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/40">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary ring-1 ring-primary/30">
          3.0
        </span>
        <span className="flex flex-1 flex-col">
          <span className="text-sm font-semibold text-foreground">
            VIDEO 3.0
          </span>
          <span className="text-xs text-muted-foreground">
            Enhanced native audio, improved element consistency
          </span>
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {/* Canvas / prompt area */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-secondary/40 p-6 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <ImagePlus className="h-5 w-5" />
          </span>
          <p className="text-sm font-medium text-foreground">
            Add start and end frames
          </p>
          <button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
            <History className="h-3.5 w-3.5" />
            History
          </button>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          placeholder='Describe your video. Use quotation marks for speaking content, e.g. Host says, "welcome to today&apos;s release." Supports multiple languages, dialects and accents.'
          className="mt-4 w-full resize-none rounded-xl border border-border bg-background/60 p-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50"
        />

        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => setMultiShot((v) => !v)}
            className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <span
              className={cn(
                "flex h-4 w-7 items-center rounded-full p-0.5 transition-colors",
                multiShot ? "bg-primary" : "bg-muted-foreground/40",
              )}
            >
              <span
                className={cn(
                  "h-3 w-3 rounded-full bg-background transition-transform",
                  multiShot && "translate-x-3",
                )}
              />
            </span>
            Multi-Shot
          </button>
          <span className="text-xs text-muted-foreground">
            Custom Multi-Shot
          </span>
        </div>
      </div>

      {/* Bottom settings bar */}
      <div className="flex flex-wrap items-center gap-3">
        <button className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40">
          <Settings2 className="h-3.5 w-3.5 text-primary" />
          720p · 5s · 16:9 · 1
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
        <button className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40">
          <Volume2 className="h-3.5 w-3.5 text-primary" />
          Native Audio
        </button>
        <button className="ml-auto flex items-center gap-2 rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-primary-foreground glow-primary transition-all hover:brightness-110">
          <Sparkles className="h-4 w-4" />
          Generate
        </button>
      </div>
    </div>
  )
}
