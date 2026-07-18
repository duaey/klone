"use client"

import { Heart, Play } from "lucide-react"

type Item = {
  image: string
  title: string
  author: string
  likes: string
  video?: boolean
  tall?: boolean
}

const items: Item[] = [
  { image: "/g1.png", title: "Return to Orbit", author: "nova_films", likes: "12.4k", video: true, tall: true },
  { image: "/g4.png", title: "Chromatic Skin", author: "editorial.ai", likes: "8.1k" },
  { image: "/g2.png", title: "Dawn of the Ancient", author: "mythmaker", likes: "23.7k", video: true, tall: true },
  { image: "/g6.png", title: "Beach Day Corgi", author: "pixel_pups", likes: "31.2k" },
  { image: "/g5.png", title: "Neon Rainfall", author: "cyber_dreams", likes: "15.9k", video: true, tall: true },
  { image: "/g3.png", title: "Autumn Stillness", author: "zen.frames", likes: "6.4k" },
  { image: "/g9.png", title: "Deep Glow", author: "abyss.studio", likes: "9.8k", tall: true },
  { image: "/g7.png", title: "Floating Isles", author: "dreamscape", likes: "18.3k" },
  { image: "/g10.png", title: "The Frost Queen", author: "epic_forge", likes: "27.5k", video: true, tall: true },
  { image: "/g8.png", title: "Desert Runner", author: "roadfilm", likes: "11.1k" },
]

export function ContentGallery() {
  return (
    <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 xl:columns-5 [&>*]:mb-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="group relative block break-inside-avoid overflow-hidden rounded-xl border border-border bg-card"
        >
          <div className="relative overflow-hidden">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                item.tall ? "aspect-[3/4]" : "aspect-square"
              }`}
            />
            {item.video && (
              <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </div>

          <div className="flex items-center justify-between gap-2 p-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {item.title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                @{item.author}
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
              <Heart className="h-3.5 w-3.5" />
              {item.likes}
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}
