"use client"

import { useState } from "react"
import {
  Aperture,
  ImageIcon,
  Clapperboard,
  Move3d,
  Frame,
  UserRound,
} from "lucide-react"
import { cn } from "@/lib/utils"

const dockItems = [
  { icon: Aperture, label: "Omni" },
  { icon: ImageIcon, label: "Image" },
  { icon: Clapperboard, label: "Video" },
  { icon: Move3d, label: "Motion" },
  { icon: Frame, label: "Canvas" },
  { icon: UserRound, label: "Avatar" },
]

export function CreationDock() {
  const [active, setActive] = useState("Omni")

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:bottom-6">
      <div className="pointer-events-auto relative">
        {/* glow halo */}
        <div
          aria-hidden
          className="absolute -inset-x-6 -inset-y-3 rounded-full bg-primary/20 blur-2xl"
        />
        <nav
          aria-label="Creation tools"
          className="relative flex items-center gap-1 rounded-full border border-primary/25 frost-panel p-1.5 shadow-2xl shadow-black/50"
        >
          {dockItems.map((item) => {
            const isActive = active === item.label
            return (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative flex items-center gap-2 rounded-full px-2.5 py-2 text-sm font-medium transition-all md:px-3.5",
                  isActive
                    ? "bg-primary text-primary-foreground glow-primary"
                    : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                )}
              >
                <item.icon
                  className={cn(
                    "h-[18px] w-[18px] shrink-0 transition-transform",
                    !isActive && "group-hover:scale-110",
                  )}
                />
                <span
                  className={cn(
                    "whitespace-nowrap",
                    isActive ? "inline" : "hidden lg:inline",
                  )}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
