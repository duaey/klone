"use client"

import { useCallback, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Slide = {
  image: string
  title: string
  highlight: string
  subtitle: string
  cta: string
  align: "left" | "right"
  tone: "dark" | "light"
}

const slides: Slide[] = [
  {
    image: "/hero-sports.png",
    title: "Frost AI",
    highlight: "Elite Creators",
    subtitle: "Applications now open — join the program",
    cta: "Apply Now",
    align: "left",
    tone: "dark",
  },
  {
    image: "/hero-agent.png",
    title: "Your favorite model,",
    highlight: "now in your agent",
    subtitle: "Meet Frost MCP & CLI",
    cta: "Explore",
    align: "left",
    tone: "light",
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
  }, [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  return (
    <div className="relative">
      <div className="relative h-44 overflow-hidden rounded-2xl sm:h-52 md:h-60">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <img
              src={slide.image || "/placeholder.svg"}
              alt={slide.subtitle}
              className="h-full w-full object-cover"
            />
            <div
              className={cn(
                "absolute inset-0",
                slide.tone === "dark"
                  ? "bg-gradient-to-r from-black/70 via-black/30 to-transparent"
                  : "bg-gradient-to-r from-white/70 via-white/20 to-transparent",
              )}
            />
            <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 md:p-9">
              <h2
                className={cn(
                  "max-w-[65%] font-serif text-3xl italic leading-tight md:text-4xl",
                  slide.tone === "dark" ? "text-white" : "text-neutral-900",
                )}
              >
                {slide.title}{" "}
                <span
                  className={cn(
                    "not-italic font-semibold text-primary",
                    slide.tone === "dark" && "text-glow",
                  )}
                >
                  {slide.highlight}
                </span>
              </h2>
              <p
                className={cn(
                  "max-w-[55%] text-sm md:text-base",
                  slide.tone === "dark" ? "text-white/80" : "text-neutral-700",
                )}
              >
                {slide.subtitle}
              </p>
              <button
                className={cn(
                  "mt-1 w-fit rounded-full px-5 py-2 text-sm font-semibold transition-all",
                  slide.tone === "dark"
                    ? "bg-primary text-primary-foreground glow-primary hover:brightness-110"
                    : "bg-neutral-900 text-white hover:bg-neutral-800",
                )}
              >
                {slide.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="mt-3 flex justify-center gap-1.5">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/40",
            )}
          />
        ))}
      </div>
    </div>
  )
}
