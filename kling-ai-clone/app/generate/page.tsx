import { Sidebar } from "@/components/sidebar"
import { GenerateStudio } from "@/components/generate-studio"
import { AssetsPanel } from "@/components/assets-panel"

export default function GeneratePage() {
  return (
    <div className="relative min-h-screen bg-background aurora-bg">
      <Sidebar />
      <main className="ml-16 md:ml-20">
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(0,560px)_1fr]">
          <section className="border-r border-border p-5 md:p-6">
            <GenerateStudio />
          </section>
          <section className="hidden flex-col lg:flex">
            <AssetsPanel />
          </section>
        </div>
      </main>
    </div>
  )
}
