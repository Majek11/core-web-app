import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { HistoryList } from "@/components/history-list"

export default function HistoryPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-64">
        <Topbar />

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">Analysis History</h1>
              <p className="text-muted-foreground">View your previously analyzed contracts and their results</p>
            </div>

            <HistoryList />
          </div>
        </main>
      </div>
    </div>
  )
}
