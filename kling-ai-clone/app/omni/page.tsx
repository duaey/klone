import { Sidebar } from "@/components/sidebar"
import { OmniStudio } from "@/components/omni-studio"
import { AssetsPanel } from "@/components/assets-panel"

export default function OmniPage() {
  return (
    <div className="relative min-h-screen bg-background aurora-bg">
      <Sidebar />
      <main className="ml-16 md:ml-20">
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <section>
            <OmniStudio />
          </section>
          <section className="hidden flex-col border-l border-border lg:flex">
            <AssetsPanel />
          </section>
        </div>
      </main>
    </div>
  )
}
