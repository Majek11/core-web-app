import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { SettingsForm } from "@/components/settings-form"

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-64">
        <Topbar />

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Configure your CORE Analyzer preferences and API settings</p>
            </div>

            <SettingsForm />
          </div>
        </main>
      </div>
    </div>
  )
}
