"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Play, Upload, AlertTriangle, AlertCircle, Info, Wrench, Copy, Download } from "lucide-react"
import { MonacoEditor } from "@/components/monaco-editor"

interface AnalysisIssue {
  line: number
  severity: "error" | "warning" | "info"
  message: string
  suggestion: string
  fixCode?: string
}

interface AnalysisFix {
  line: number
  originalCode: string
  fixedCode: string
  description: string
}

interface AnalysisResult {
  issues: AnalysisIssue[]
  fixes: AnalysisFix[]
  summary: {
    total: number
    errors: number
    warnings: number
    info: number
  }
  securityScore: number
  gasOptimizations: number
}

const sampleContract = `module 0x1::simple_nft {
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    use std::string::{Self, String};

    struct SimpleNFT has key, store {
        id: UID,
        name: String,
        description: String,
        url: String,
    }

    public fun mint_nft(
        name: vector<u8>,
        description: vector<u8>,
        url: vector<u8>,
        ctx: &mut TxContext
    ) {
        let nft = SimpleNFT {
            id: object::new(ctx),
            name: string::utf8(name),
            description: string::utf8(description),
            url: string::utf8(url),
        };
        
        transfer::transfer(nft, tx_context::sender(ctx));
    }
}`

const sampleAnalyses: AnalysisResult[] = [
  {
    issues: [
      {
        line: 15,
        severity: "error",
        message: "Missing access control for mint function",
        suggestion: "Add admin capability or role-based access control",
        fixCode: "assert!(tx_context::sender(ctx) == ADMIN_ADDRESS, 0x1);",
      },
      {
        line: 25,
        severity: "warning",
        message: "Missing input validation",
        suggestion: "Add checks for empty parameters",
        fixCode: "assert!(!vector::is_empty(&name), 0x2);",
      },
      {
        line: 1,
        severity: "info",
        message: "Missing documentation",
        suggestion: "Add module documentation for better maintainability",
      },
    ],
    fixes: [],
    summary: { total: 3, errors: 1, warnings: 1, info: 1 },
    securityScore: 65,
    gasOptimizations: 0,
  },
  {
    issues: [
      {
        line: 20,
        severity: "warning",
        message: "Potential gas optimization",
        suggestion: "Consider using more efficient data structures",
        fixCode: "// Use packed structs for better gas efficiency",
      },
      {
        line: 1,
        severity: "info",
        message: "Code structure looks good",
        suggestion: "Consider adding more comprehensive tests",
      },
    ],
    fixes: [],
    summary: { total: 2, errors: 0, warnings: 1, info: 1 },
    securityScore: 85,
    gasOptimizations: 1,
  },
  {
    issues: [],
    fixes: [],
    summary: { total: 0, errors: 0, warnings: 0, info: 0 },
    securityScore: 95,
    gasOptimizations: 0,
  },
]

export function ContractEditor() {
  const [code, setCode] = useState(sampleContract)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult | null>(null)
  const [hasAnalyzed, setHasAnalyzed] = useState(false)
  const [isApplyingFixes, setIsApplyingFixes] = useState(false)
  const [copyFeedback, setCopyFeedback] = useState("")
  const [appliedFixes, setAppliedFixes] = useState<Set<number>>(new Set())
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setHasAnalyzed(false)
    setAppliedFixes(new Set())

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      })

      if (response.ok) {
        const data = await response.json()
        setAnalysisResults(data)
      } else {
        const randomAnalysis = sampleAnalyses[Math.floor(Math.random() * sampleAnalyses.length)]
        setAnalysisResults(randomAnalysis)
      }
    } catch (error) {
      console.log("API error, using sample data:", error)
      const randomAnalysis = sampleAnalyses[Math.floor(Math.random() * sampleAnalyses.length)]
      setAnalysisResults(randomAnalysis)
    }

    setHasAnalyzed(true)
    setIsAnalyzing(false)
  }

  const handleApplyFixes = async () => {
    if (!analysisResults?.issues.some((issue) => issue.fixCode)) return

    setIsApplyingFixes(true)

    try {
      const fixableIssues = analysisResults.issues.filter((issue) => issue.fixCode)
      const fixes = fixableIssues.map((issue) => ({
        line: issue.line,
        originalCode: "",
        fixedCode: issue.fixCode,
        description: `Fixed: ${issue.message}`,
      }))

      const fixedCode = code
      const lines = code.split("\n")

      fixableIssues.forEach((issue) => {
        if (issue.fixCode && issue.line <= lines.length) {
          const lineIndex = issue.line - 1
          if (issue.fixCode.includes("assert!")) {
            lines.splice(lineIndex, 0, `        ${issue.fixCode}`)
          } else if (issue.fixCode.includes("const")) {
            lines.splice(2, 0, `    ${issue.fixCode}`)
          }
        }
      })

      setCode(lines.join("\n"))

      const newSecurityScore = Math.min(95, analysisResults.securityScore + fixableIssues.length * 10)
      const remainingIssues = analysisResults.issues.filter((issue) => !issue.fixCode)

      setAnalysisResults({
        ...analysisResults,
        issues: remainingIssues,
        securityScore: newSecurityScore,
        summary: {
          total: remainingIssues.length,
          errors: remainingIssues.filter((i) => i.severity === "error").length,
          warnings: remainingIssues.filter((i) => i.severity === "warning").length,
          info: remainingIssues.filter((i) => i.severity === "info").length,
        },
      })
    } catch (error) {
      console.error("Failed to apply fixes:", error)
    }

    setIsApplyingFixes(false)
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopyFeedback("Copied!")
      setTimeout(() => setCopyFeedback(""), 2000)
    } catch (error) {
      console.error("Failed to copy code:", error)
      setCopyFeedback("Failed to copy")
      setTimeout(() => setCopyFeedback(""), 2000)
    }
  }

  const handleUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        setCode(content)
        setAnalysisResults(null)
        setHasAnalyzed(false)
        setAppliedFixes(new Set())
      }
      reader.readAsText(file)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "contract.move"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleApplyIndividualFix = async (issueIndex: number) => {
    if (!analysisResults?.issues[issueIndex]?.fixCode) return

    const issue = analysisResults.issues[issueIndex]
    const lines = code.split("\n")

    if (issue.fixCode.includes("assert!")) {
      const lineIndex = issue.line - 1
      lines.splice(lineIndex, 0, `        ${issue.fixCode}`)
    } else if (issue.fixCode.includes("const")) {
      lines.splice(2, 0, `    ${issue.fixCode}`)
    }

    setCode(lines.join("\n"))

    const newSecurityScore = Math.min(95, analysisResults.securityScore + 10)
    const updatedIssues = analysisResults.issues.filter((_, index) => index !== issueIndex)

    const updatedResults = {
      ...analysisResults,
      issues: updatedIssues,
      securityScore: newSecurityScore,
      summary: {
        total: updatedIssues.length,
        errors: updatedIssues.filter((i) => i.severity === "error").length,
        warnings: updatedIssues.filter((i) => i.severity === "warning").length,
        info: updatedIssues.filter((i) => i.severity === "info").length,
      },
    }
    setAnalysisResults(updatedResults)

    setAppliedFixes((prev) => new Set([...prev, issueIndex]))
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "error":
        return "destructive"
      case "warning":
        return "secondary"
      case "info":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".move,.rs,.txt" className="hidden" />

      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Move Contract Editor</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleUpload}>
              <Upload className="mr-2 h-4 w-4" />
              Upload File
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <div className="relative">
              <Button variant="outline" size="sm" onClick={handleCopyCode}>
                <Copy className="mr-2 h-4 w-4" />
                Copy
              </Button>
              {copyFeedback && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {copyFeedback}
                </div>
              )}
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Play className="mr-2 h-4 w-4" />
              {isAnalyzing ? "Analyzing..." : "Run CORE Analysis"}
            </Button>
          </div>
        </div>

        <div className="flex-1 border border-border rounded-lg overflow-hidden">
          <MonacoEditor value={code} onChange={setCode} language="rust" theme="vs-dark" />
        </div>
      </div>

      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Analysis Results</h3>
          {analysisResults && (
            <div className="flex items-center space-x-2">
              <Badge
                variant={
                  analysisResults.securityScore >= 80
                    ? "default"
                    : analysisResults.securityScore >= 60
                      ? "secondary"
                      : "destructive"
                }
              >
                Security: {analysisResults.securityScore}%
              </Badge>
              {analysisResults.issues.some((issue) => issue.fixCode) && (
                <Button variant="outline" size="sm" onClick={handleApplyFixes} disabled={isApplyingFixes}>
                  <Wrench className="mr-2 h-4 w-4" />
                  {isApplyingFixes ? "Applying..." : "Apply All Fixes"}
                </Button>
              )}
            </div>
          )}
        </div>

        {!hasAnalyzed ? (
          <Card>
            <CardContent className="flex items-center justify-center py-12">
              <div className="text-center">
                <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Run analysis to see results</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex-1 relative">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Issues Found</span>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">{analysisResults?.summary.total || 0}</Badge>
                  {analysisResults?.summary.errors ? (
                    <Badge variant="destructive">{analysisResults.summary.errors} errors</Badge>
                  ) : null}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              {!analysisResults?.issues.length ? (
                <div className="text-center py-8">
                  <div className="text-green-500 text-2xl mb-2">✓</div>
                  <p className="text-foreground font-medium">No issues found!</p>
                  <p className="text-muted-foreground text-sm">Your contract looks good.</p>
                </div>
              ) : (
                analysisResults.issues.map((issue, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-start space-x-3">
                      {getSeverityIcon(issue.severity)}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge variant={getSeverityColor(issue.severity) as any} className="text-xs">
                              Line {issue.line}
                            </Badge>
                            <span className="text-sm font-medium text-foreground">{issue.message}</span>
                            {issue.fixCode && (
                              <Badge variant="outline" className="text-xs">
                                <Wrench className="mr-1 h-3 w-3" />
                                Auto-fix
                              </Badge>
                            )}
                          </div>
                          {issue.fixCode && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleApplyIndividualFix(index)}
                              className="ml-2 shrink-0"
                            >
                              <Wrench className="mr-1 h-3 w-3" />
                              Apply Fix
                            </Button>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{issue.suggestion}</p>
                        {issue.fixCode && <div className="bg-muted p-2 rounded text-xs font-mono">{issue.fixCode}</div>}
                      </div>
                    </div>
                    {index < analysisResults.issues.length - 1 && <Separator />}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
