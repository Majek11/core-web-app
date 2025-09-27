import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { PluginDownload } from "@/components/plugin-download"

export default function PluginPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-64">
        <Topbar />

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">VS Code Plugin</h1>
              <p className="text-muted-foreground">
                Install the CORE Analyzer plugin to analyze Move contracts directly in your IDE
              </p>
            </div>

            <PluginDownload />
          </div>
        </main>
      </div>
    </div>
  )
}
