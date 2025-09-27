import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"

export function Topbar() {
  return (
    <header className="h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-foreground">CORE Analyzer</h2>
        </div>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <span className="text-sm text-muted-foreground">Project: Move Contracts</span>
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
