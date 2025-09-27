import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { AnalyzeContract } from "@/components/analyze-contract"

export default function HomePage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-64">
        <Topbar />

        <main className="flex-1 overflow-auto">
          <AnalyzeContract />
        </main>
      </div>
    </div>
  )
}
