"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Compass,
  FolderOpen,
  Aperture,
  Clapperboard,
  LayoutGrid,
  Grid2x2,
  Snowflake,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: Compass, label: "Explore", href: "/" },
  { icon: FolderOpen, label: "Assets", href: "/assets" },
  { icon: Aperture, label: "Omni", href: "/omni" },
  { icon: Clapperboard, label: "Generate", href: "/generate" },
  { icon: LayoutGrid, label: "Canvas", href: "/canvas" },
  { icon: Grid2x2, label: "All Tools", href: "/all-tools" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-16 flex-col items-center border-r border-sidebar-border bg-sidebar py-4 md:w-20">
      <Link
        href="/"
        aria-label="Frost AI home"
        className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground glow-primary"
      >
        <Snowflake className="h-5 w-5" />
      </Link>

      <nav className="flex flex-1 flex-col items-center gap-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group flex w-14 flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] font-medium transition-colors md:text-[11px]",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
                  isActive
                    ? "bg-primary/15 ring-1 ring-primary/40 shadow-[0_0_18px_-4px_var(--primary)]"
                    : "bg-transparent group-hover:bg-secondary",
                )}
              >
                <item.icon className="h-[18px] w-[18px]" />
              </span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-3 pt-4">
        <button className="rounded-xl border border-sidebar-border px-3 py-1.5 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary">
          Sign In
        </button>
        <div className="rounded-xl bg-secondary/60 px-2 py-1.5 text-center text-[9px] leading-tight text-muted-foreground">
          Plans from
          <br />
          <span className="font-semibold text-primary">$6.99</span>
        </div>
      </div>
    </aside>
  )
}
