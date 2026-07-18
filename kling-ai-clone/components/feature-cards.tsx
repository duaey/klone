"use client"

import Link from "next/link"
import {
  ArrowRight,
  ImageIcon,
  Clapperboard,
  Move3d,
  PenTool,
  UserRound,
  Aperture,
} from "lucide-react"

const features = [
  { icon: ImageIcon, label: "Image Generation", href: "/generate" },
  { icon: Clapperboard, label: "Video Generation", href: "/generate" },
  { icon: Move3d, label: "Motion Control", href: "/all-tools" },
  { icon: PenTool, label: "Frost Canvas", badge: "Agent", href: "/canvas" },
  { icon: UserRound, label: "Avatar 2.0", href: "/all-tools" },
]

export function FeatureCards() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {/* Featured highlighted card */}
      <Link
        href="/omni"
        className="group relative col-span-2 flex items-center justify-between overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/25 via-card to-card p-4 text-left transition-all hover:border-primary/70 hover:shadow-[0_0_28px_-8px_var(--primary)] sm:col-span-1 lg:col-span-1"
      >
        <div
          aria-hidden
          className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/30 blur-2xl transition-opacity group-hover:opacity-100"
        />
        <div className="relative flex flex-col gap-1">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 text-primary ring-1 ring-primary/40">
            <Aperture className="h-4 w-4" />
          </span>
          <span className="mt-2 text-sm font-semibold leading-tight text-foreground">
            Omni Does It All
          </span>
          <span className="mt-2 w-fit rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground glow-primary">
            Experience Now
          </span>
        </div>
      </Link>

      {features.map((feature) => (
        <Link
          key={feature.label}
          href={feature.href}
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-4 text-left transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-[0_0_24px_-10px_var(--primary)]"
        >
          {feature.badge && (
            <span className="absolute right-3 top-3 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary ring-1 ring-primary/30">
              {feature.badge}
            </span>
          )}
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary/15">
            <feature.icon className="h-4 w-4" />
          </span>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm font-semibold leading-tight text-foreground">
              {feature.label}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
        </Link>
      ))}
    </div>
  )
}
