import { Sidebar } from "@/components/sidebar"
import { HeroCarousel } from "@/components/hero-carousel"
import { FeatureCards } from "@/components/feature-cards"
import { GalleryToolbar } from "@/components/gallery-toolbar"
import { ContentGallery } from "@/components/content-gallery"
import { CreationDock } from "@/components/creation-dock"

export default function Page() {
  return (
    <div className="relative min-h-screen bg-background aurora-bg">
      <Sidebar />
      <main className="ml-16 md:ml-20">
        <div className="mx-auto max-w-[1600px] px-4 py-5 pb-28 md:px-6">
          <div className="flex flex-col gap-6">
            <HeroCarousel />
            <FeatureCards />
            <div className="flex flex-col gap-5">
              <GalleryToolbar />
              <ContentGallery />
            </div>
          </div>
        </div>
      </main>
      <CreationDock />
    </div>
  )
}
