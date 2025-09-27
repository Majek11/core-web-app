"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, ExternalLink, CheckCircle, Code, Zap, Shield, Clock } from "lucide-react"

const features = [
  {
    icon: <Code className="h-5 w-5" />,
    title: "Syntax Highlighting",
    description: "Enhanced Move language support with intelligent syntax highlighting",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Real-time Analysis",
    description: "Get instant feedback on your code as you type",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Security Checks",
    description: "Automated vulnerability detection and security recommendations",
  },
  {
    icon: <Clock className="h-5 w-5" />,
    title: "Quick Fixes",
    description: "One-click fixes for common issues and best practices",
  },
]

const installSteps = [
  "Download the CORE Analyzer VS Code extension (.vsix file)",
  "Open VS Code and go to Extensions (Ctrl+Shift+X)",
  "Click the '...' menu and select 'Install from VSIX...'",
  "Select the downloaded .vsix file",
  "Reload VS Code to activate the extension",
]

export function PluginDownload() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)

    // Simulate download
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In a real implementation, this would trigger the actual download
    // For demo purposes, we'll just show the success state
    setDownloaded(true)
    setIsDownloading(false)

    // Reset after 3 seconds
    setTimeout(() => setDownloaded(false), 3000)
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Main Download Card */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">CORE Analyzer for VS Code</CardTitle>
              <CardDescription className="text-base mt-2">
                Bring the power of CORE analysis directly to your development environment
              </CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">
              v1.0.0
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="relative space-y-6">
          <div className="flex items-center justify-center">
            <Button
              size="lg"
              onClick={handleDownload}
              disabled={isDownloading}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                  Downloading...
                </>
              ) : downloaded ? (
                <>
                  <CheckCircle className="mr-3 h-5 w-5" />
                  Downloaded!
                </>
              ) : (
                <>
                  <Download className="mr-3 h-5 w-5" />
                  Download VS Code Plugin (.vsix)
                </>
              )}
            </Button>
          </div>

          {downloaded && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Plugin downloaded successfully! Follow the installation steps below.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">System Requirements</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• VS Code 1.70.0 or higher</li>
                <li>• Move language support</li>
                <li>• Internet connection for analysis</li>
                <li>• 50MB free disk space</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">What's Included</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• CORE analysis engine</li>
                <li>• Move syntax highlighting</li>
                <li>• Error detection & fixes</li>
                <li>• Code completion</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <Card>
        <CardHeader>
          <CardTitle>Key Features</CardTitle>
          <CardDescription>Everything you need for professional Move development</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="text-primary mt-1">{feature.icon}</div>
                <div>
                  <h5 className="font-medium text-foreground">{feature.title}</h5>
                  <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Installation Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Installation Guide</CardTitle>
          <CardDescription>Follow these simple steps to install the plugin</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {installSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <p className="text-sm text-foreground pt-0.5">{step}</p>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Need help? Check out our documentation or contact support.
              </p>
            </div>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Docs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
