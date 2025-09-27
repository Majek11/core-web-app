"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Eye, FileText, Clock, AlertTriangle, AlertCircle, Info, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface HistoryItem {
  id: string
  name: string
  type: "analysis" | "generation"
  timestamp: Date
  issueCount: number
  severity: "high" | "medium" | "low"
  preview: string
}

const sampleHistory: HistoryItem[] = [
  {
    id: "1",
    name: "simple_nft.move",
    type: "analysis",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    issueCount: 2,
    severity: "medium",
    preview: "module 0x1::simple_nft {\n    use sui::object::{Self, UID};\n    use sui::transfer;",
  },
  {
    id: "2",
    name: "Generated: Fungible Token",
    type: "generation",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    issueCount: 0,
    severity: "low",
    preview: "module 0x1::fungible_token {\n    use sui::coin::{Self, Coin, TreasuryCap};",
  },
  {
    id: "3",
    name: "dao_governance.move",
    type: "analysis",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    issueCount: 5,
    severity: "high",
    preview: "module 0x1::dao_governance {\n    use sui::object::{Self, UID};\n    use sui::table;",
  },
  {
    id: "4",
    name: "Generated: NFT Collection",
    type: "generation",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    issueCount: 1,
    severity: "low",
    preview: "module 0x1::nft_collection {\n    use sui::object::{Self, UID};\n    use std::string;",
  },
  {
    id: "5",
    name: "lending_protocol.move",
    type: "analysis",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    issueCount: 8,
    severity: "high",
    preview: "module 0x1::lending_protocol {\n    use sui::coin::{Self, Coin};\n    use sui::balance;",
  },
]

export function HistoryList() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const router = useRouter()

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem("core-analyzer-history")
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory)
        setHistory(
          parsed.map((item: any) => ({
            ...item,
            timestamp: new Date(item.timestamp),
          })),
        )
      } catch (error) {
        console.error("Failed to parse history:", error)
        setHistory(sampleHistory)
      }
    } else {
      setHistory(sampleHistory)
      // Save sample history to localStorage
      localStorage.setItem("core-analyzer-history", JSON.stringify(sampleHistory))
    }
  }, [])

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) {
      return `${minutes} minutes ago`
    } else if (hours < 24) {
      return `${hours} hours ago`
    } else {
      return `${days} days ago`
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      case "medium":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "low":
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  const handleView = (item: HistoryItem) => {
    // Store the selected item in localStorage for the main page to load
    localStorage.setItem("core-analyzer-selected", JSON.stringify(item))
    router.push("/")
  }

  const handleDelete = (id: string) => {
    const updatedHistory = history.filter((item) => item.id !== id)
    setHistory(updatedHistory)
    localStorage.setItem("core-analyzer-history", JSON.stringify(updatedHistory))
  }

  if (history.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No History Yet</h3>
            <p className="text-muted-foreground">Start analyzing or generating contracts to see them here</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {history.map((item, index) => (
        <Card key={item.id} className="hover:bg-accent/50 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {item.type === "analysis" ? (
                    <FileText className="h-5 w-5 text-primary" />
                  ) : (
                    <div className="h-5 w-5 text-primary">✨</div>
                  )}
                  <CardTitle className="text-base">{item.name}</CardTitle>
                </div>
                <Badge variant={item.type === "analysis" ? "default" : "secondary"} className="text-xs">
                  {item.type === "analysis" ? "Analysis" : "Generated"}
                </Badge>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleView(item)}>
                  <Eye className="mr-2 h-4 w-4" />
                  View
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(item.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{formatTimestamp(item.timestamp)}</span>
                </div>

                <div className="flex items-center space-x-2">
                  {getSeverityIcon(item.severity)}
                  <span className="text-foreground">
                    {item.issueCount} {item.issueCount === 1 ? "issue" : "issues"}
                  </span>
                  <Badge variant={getSeverityColor(item.severity) as any} className="text-xs">
                    {item.severity}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 rounded-md p-3">
              <pre className="text-xs text-muted-foreground font-mono overflow-hidden">
                {item.preview}
                {item.preview.length > 100 && "..."}
              </pre>
            </div>
          </CardContent>

          {index < history.length - 1 && <Separator className="mt-4" />}
        </Card>
      ))}
    </div>
  )
}
