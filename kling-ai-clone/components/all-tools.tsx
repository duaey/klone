import {
  Clapperboard,
  Film,
  UserSquare,
  Move3d,
  UserRound,
  Scissors,
  Wand2,
  Video,
  Sparkles,
  AudioLines,
  Type,
  ImageIcon,
  Palette,
  Brush,
  Expand,
  Eraser,
  Shirt,
  Boxes,
  Mic,
  Music,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Tool = { icon: LucideIcon; label: string; badge?: "HOT" | "NEW" }

const models = [
  { tag: "3.0", title: "VIDEO 3.0 Omni", desc: "All-in-one multimodal input, voice" },
  { tag: "3.0", title: "IMAGE 3.0 Omni", desc: "Enhanced narrative expression" },
  { tag: "3.0", title: "VIDEO 3.0", desc: "Enhanced native audio, improved" },
  { tag: "3.0", title: "IMAGE 3.0", desc: "Enhanced consistency, flexible" },
]

const videoTools: Tool[] = [
  { icon: Clapperboard, label: "Text to Video" },
  { icon: Film, label: "Image to Video" },
  { icon: UserSquare, label: "Image/Subject Reference" },
  { icon: Move3d, label: "Motion Control", badge: "HOT" },
  { icon: UserRound, label: "Digital Human" },
  { icon: Scissors, label: "Smart Shot Segmentation", badge: "NEW" },
  { icon: Wand2, label: "Instruction Transformation" },
  { icon: Video, label: "Video Reference" },
  { icon: Sparkles, label: "Creative Effects" },
  { icon: AudioLines, label: "Lip Sync" },
  { icon: Boxes, label: "Custom Model" },
]

const imageTools: Tool[] = [
  { icon: Type, label: "Text to Image" },
  { icon: ImageIcon, label: "Image Reference" },
  { icon: Palette, label: "Restyle" },
  { icon: Brush, label: "Inpaint" },
  { icon: Expand, label: "Image Expansion" },
  { icon: Eraser, label: "Remove" },
  { icon: UserRound, label: "Virtual Model" },
  { icon: Shirt, label: "AI Outfit" },
]

const soundTools: Tool[] = [
  { icon: Mic, label: "Text to Audio" },
  { icon: Music, label: "Video to Audio" },
]

function ToolGrid({ tools }: { tools: Tool[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {tools.map((tool) => (
        <button
          key={tool.label}
          className="group relative flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center transition-all hover:border-primary/50 hover:shadow-[0_0_24px_-10px_var(--primary)]"
        >
          {tool.badge && (
            <span
              className={cn(
                "absolute right-2 top-2 rounded-full px-1.5 py-0.5 text-[9px] font-bold",
                tool.badge === "HOT"
                  ? "bg-destructive/20 text-destructive"
                  : "bg-primary/20 text-primary",
              )}
            >
              {tool.badge}
            </span>
          )}
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary/15">
            <tool.icon className="h-5 w-5" />
          </span>
          <span className="text-xs font-medium leading-tight text-foreground">
            {tool.label}
          </span>
        </button>
      ))}
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function AllTools() {
  return (
    <div className="flex flex-col gap-8 p-5 md:p-6">
      <h1 className="text-lg font-bold text-foreground">All Tools</h1>

      <Section title="Recommended Models">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {models.map((m) => (
            <button
              key={m.title}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-all hover:border-primary/50 hover:shadow-[0_0_24px_-10px_var(--primary)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary ring-1 ring-primary/30">
                {m.tag}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  {m.title}
                </span>
                <span className="text-xs text-muted-foreground">{m.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Video Generation">
        <ToolGrid tools={videoTools} />
      </Section>

      <Section title="Image Generation">
        <ToolGrid tools={imageTools} />
      </Section>

      <Section title="Sound Generation">
        <ToolGrid tools={soundTools} />
      </Section>
    </div>
  )
}
