"use client"

import { useState } from "react"
import { Search, Upload } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = ["Recommended", "Follows", "Events"]
const pills = [
  "For You",
  "Shorts",
  "Sports",
  "4K",
  "3.0 Model",
  "Motion Control",
  "Creatives",
]

export function GalleryToolbar() {
  const [activeTab, setActiveTab] = useState("Recommended")
  const [activePill, setActivePill] = useState("For You")

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Segmented tabs */}
        <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="hidden h-6 w-px bg-border sm:block" />

        {/* Search */}
        <div className="relative flex-1 sm:min-w-[240px] sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search"
            className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50"
          />
        </div>

        <button className="ml-auto flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
          <Upload className="h-4 w-4" />
          Publish
        </button>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {pills.map((pill) => (
          <button
            key={pill}
            onClick={() => setActivePill(pill)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              activePill === pill
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground",
            )}
          >
            {pill}
            {pill === "Sports" && (
              <span className="ml-1 text-primary">Live</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
