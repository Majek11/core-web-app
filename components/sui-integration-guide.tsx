"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ExternalLink, Shield, Database, Key, Anchor } from "lucide-react"

interface SuiStackOption {
  name: string
  description: string
  useCase: string
  icon: React.ReactNode
  status: "recommended" | "optional" | "advanced"
  integrationComplexity: "low" | "medium" | "high"
  benefits: string[]
}

const suiStackOptions: SuiStackOption[] = [
  {
    name: "zkLogin",
    description: "Zero-knowledge authentication system for seamless user onboarding",
    useCase: "User authentication without traditional wallet setup",
    icon: <Key className="h-5 w-5" />,
    status: "recommended",
    integrationComplexity: "medium",
    benefits: [
      "Gasless onboarding for new users",
      "Web2-like UX with Web3 security",
      "Support for OAuth providers (Google, Facebook, etc.)",
      "No seed phrase management required",
    ],
  },
  {
    name: "Walrus",
    description: "Decentralized storage protocol for large data and files",
    useCase: "Store contract source code, analysis reports, and documentation",
    icon: <Database className="h-5 w-5" />,
    status: "recommended",
    integrationComplexity: "low",
    benefits: [
      "Decentralized storage for contract artifacts",
      "Cost-effective for large files",
      "Immutable storage for audit trails",
      "Easy integration with existing workflows",
    ],
  },
  {
    name: "Seal",
    description: "Privacy-preserving computation framework",
    useCase: "Private contract analysis and confidential vulnerability reporting",
    useCase: "Private contract analysis without exposing source code",
    icon: <Shield className="h-5 w-5" />,
    status: "advanced",
    integrationComplexity: "high",
    benefits: [
      "Analyze contracts without revealing source code",
      "Private vulnerability reporting",
      "Confidential audit results",
      "Enterprise-grade privacy",
    ],
  },
  {
    name: "Nautilus",
    description: "Advanced wallet infrastructure and developer tools",
    useCase: "Enhanced wallet integration and transaction management",
    icon: <Anchor className="h-5 w-5" />,
    status: "optional",
    integrationComplexity: "medium",
    benefits: ["Advanced wallet features", "Better transaction UX", "Multi-sig support", "Enhanced developer tools"],
  },
]

export function SuiIntegrationGuide() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "recommended":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "optional":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "advanced":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "low":
        return "text-green-500"
      case "medium":
        return "text-yellow-500"
      case "high":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Sui Stack Integration</h2>
        <p className="text-muted-foreground">Enhance CORE Analyzer with Sui ecosystem components</p>
      </div>

      <div className="grid gap-6">
        {suiStackOptions.map((option, index) => (
          <Card key={index} className="border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">{option.icon}</div>
                  <div>
                    <CardTitle className="text-lg">{option.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge className={getStatusColor(option.status)}>{option.status}</Badge>
                  <span className={`text-xs font-medium ${getComplexityColor(option.integrationComplexity)}`}>
                    {option.integrationComplexity} complexity
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-foreground mb-2">Use Case</h4>
                <p className="text-sm text-muted-foreground">{option.useCase}</p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-2">Benefits</h4>
                <ul className="space-y-1">
                  {option.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Documentation
                </Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Integrate {option.name}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-primary">Recommended Integration Order</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            <li className="flex items-center text-sm">
              <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mr-3">
                1
              </span>
              <strong>Walrus</strong> - Start with decentralized storage for contract artifacts and reports
            </li>
            <li className="flex items-center text-sm">
              <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mr-3">
                2
              </span>
              <strong>zkLogin</strong> - Add seamless user authentication for better UX
            </li>
            <li className="flex items-center text-sm">
              <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mr-3">
                3
              </span>
              <strong>Nautilus</strong> - Enhance wallet integration for power users
            </li>
            <li className="flex items-center text-sm">
              <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mr-3">
                4
              </span>
              <strong>Seal</strong> - Add privacy features for enterprise customers
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}
