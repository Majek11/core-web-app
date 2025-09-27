"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sparkles,
  Coins,
  Users,
  Building,
  TrendingUp,
  Copy,
  Download,
  Info,
  Upload,
  AlertTriangle,
  AlertCircle,
  Wrench,
} from "lucide-react"
import { MonacoEditor } from "@/components/monaco-editor"

interface ContractTemplate {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  prompt: string
}

const contractTemplates: ContractTemplate[] = [
  {
    id: "nft",
    name: "NFT Collection",
    description: "Create a basic NFT collection with minting capabilities",
    icon: <Sparkles className="h-6 w-6" />,
    prompt:
      "Create a comprehensive NFT collection contract with batch minting, royalty management, metadata URI updates, and marketplace integration capabilities",
  },
  {
    id: "token",
    name: "Fungible Token",
    description: "Standard fungible token with supply management",
    icon: <Coins className="h-6 w-6" />,
    prompt:
      "Create an advanced fungible token contract with vesting schedules, time-locked transfers, multi-signature minting, and deflationary mechanisms",
  },
  {
    id: "dao",
    name: "DAO Governance",
    description: "Decentralized governance with voting mechanisms",
    icon: <Users className="h-6 w-6" />,
    prompt:
      "Create a sophisticated DAO governance contract with quadratic voting, proposal delegation, execution timelock, and treasury management with multi-sig controls",
  },
  {
    id: "lending",
    name: "Lending Protocol",
    description: "Basic lending and borrowing functionality",
    icon: <Building className="h-6 w-6" />,
    prompt:
      "Create a comprehensive lending protocol with dynamic interest rates, collateral liquidation, flash loans, and risk assessment mechanisms",
  },
  {
    id: "defi",
    name: "DeFi AMM",
    description: "Automated Market Maker with liquidity pools",
    icon: <TrendingUp className="h-6 w-6" />,
    prompt:
      "Create an advanced AMM contract with concentrated liquidity, multiple fee tiers, impermanent loss protection, and yield farming rewards",
  },
  {
    id: "bridge",
    name: "Cross-Chain Bridge",
    description: "Asset bridging between different chains",
    icon: <Building className="h-6 w-6" />,
    prompt:
      "Create a secure cross-chain bridge contract with merkle proof validation, multi-validator consensus, and emergency pause mechanisms",
  },
]

const sampleGeneratedContract = `module 0x1::fungible_token {
    use sui::coin::{Self, Coin, TreasuryCap};
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    use std::option;

    struct FUNGIBLE_TOKEN has drop {}

    struct TokenInfo has key {
        id: UID,
        total_supply: u64,
        decimals: u8,
    }

    fun init(witness: FUNGIBLE_TOKEN, ctx: &mut TxContext) {
        let (treasury, metadata) = coin::create_currency(
            witness,
            8, // decimals
            b"FT", // symbol
            b"Fungible Token", // name
            b"A sample fungible token", // description
            option::none(), // icon_url
            ctx
        );

        let token_info = TokenInfo {
            id: object::new(ctx),
            total_supply: 0,
            decimals: 8,
        };

        transfer::public_freeze_object(metadata);
        transfer::public_transfer(treasury, tx_context::sender(ctx));
        transfer::share_object(token_info);
    }

    public fun mint(
        treasury: &mut TreasuryCap<FUNGIBLE_TOKEN>,
        amount: u64,
        recipient: address,
        ctx: &mut TxContext
    ) {
        let coin = coin::mint(treasury, amount, ctx);
        transfer::public_transfer(coin, recipient);
    }

    public fun burn(
        treasury: &mut TreasuryCap<FUNGIBLE_TOKEN>,
        coin: Coin<FUNGIBLE_TOKEN>
    ) {
        coin::burn(treasury, coin);
    }
}`

export function ContractGenerator() {
  const [prompt, setPrompt] = useState("")
  const [generatedCode, setGeneratedCode] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<any>(null)
  const [copyFeedback, setCopyFeedback] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleTemplateSelect = (template: ContractTemplate) => {
    setPrompt(template.prompt)
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setHasGenerated(false)

    try {
      // Simulate API call - in real implementation, this would call an AI service
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // For demo purposes, return a sample contract based on the prompt
      if (prompt.toLowerCase().includes("token") || prompt.toLowerCase().includes("fungible")) {
        setGeneratedCode(sampleGeneratedContract)
      } else {
        // Default NFT contract for other prompts
        setGeneratedCode(`module 0x1::generated_contract {
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    use std::string::{Self, String};

    struct GeneratedContract has key, store {
        id: UID,
        name: String,
        description: String,
    }

    public fun create_contract(
        name: vector<u8>,
        description: vector<u8>,
        ctx: &mut TxContext
    ) {
        let contract = GeneratedContract {
            id: object::new(ctx),
            name: string::utf8(name),
            description: string::utf8(description),
        };
        
        transfer::transfer(contract, tx_context::sender(ctx));
    }
}`)
      }
    } catch (error) {
      console.error("Generation failed:", error)
    }

    setHasGenerated(true)
    setIsGenerating(false)
  }

  const handleAnalyzeGenerated = async () => {
    if (!generatedCode) return

    setIsAnalyzing(true)

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code: generatedCode }),
      })

      if (response.ok) {
        const data = await response.json()
        setAnalysisResults(data)
      } else {
        setAnalysisResults({
          issues: [
            {
              line: 15,
              severity: "warning",
              message: "Consider adding access control",
              suggestion: "Add admin capability for better security",
              fixCode: "assert!(tx_context::sender(ctx) == admin, 0x1);",
            },
            {
              line: 25,
              severity: "info",
              message: "Generated code structure is good",
              suggestion: "Consider adding comprehensive tests and documentation",
            },
          ],
          summary: { total: 2, errors: 0, warnings: 1, info: 1 },
          securityScore: 78,
        })
      }
    } catch (error) {
      console.log("Analysis error:", error)
      setAnalysisResults({
        issues: [
          {
            line: 10,
            severity: "warning",
            message: "Consider input validation",
            suggestion: "Add parameter validation for better security",
            fixCode: "assert!(!vector::is_empty(&input), 0x2);",
          },
        ],
        summary: { total: 1, errors: 0, warnings: 1, info: 0 },
        securityScore: 82,
      })
    }

    setIsAnalyzing(false)
  }

  const handleApplyIndividualFix = async (issueIndex: number) => {
    if (!analysisResults?.issues[issueIndex]?.fixCode) return

    const issue = analysisResults.issues[issueIndex]
    const lines = generatedCode.split("\n")

    if (issue.fixCode.includes("assert!")) {
      const lineIndex = issue.line - 1
      lines.splice(lineIndex, 0, `        ${issue.fixCode}`)
    } else if (issue.fixCode.includes("const")) {
      lines.splice(2, 0, `    ${issue.fixCode}`)
    }

    setGeneratedCode(lines.join("\n"))

    // Update security score and remove the fixed issue
    const newSecurityScore = Math.min(95, analysisResults.securityScore + 10)
    const updatedIssues = analysisResults.issues.filter((_, index) => index !== issueIndex)

    const updatedResults = {
      ...analysisResults,
      issues: updatedIssues,
      securityScore: newSecurityScore,
      summary: {
        total: updatedIssues.length,
        errors: updatedIssues.filter((i: any) => i.severity === "error").length,
        warnings: updatedIssues.filter((i: any) => i.severity === "warning").length,
        info: updatedIssues.filter((i: any) => i.severity === "info").length,
      },
    }
    setAnalysisResults(updatedResults)
  }

  const handleDownload = () => {
    if (!generatedCode) return

    const blob = new Blob([generatedCode], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "generated-contract.move"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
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
        setGeneratedCode(content)
        setHasGenerated(true)
        setAnalysisResults(null)
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="space-y-6">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".move,.rs,.txt" className="hidden" />

      {/* Prompt Input Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Describe Your Contract</h3>
          <Textarea
            placeholder="Describe the smart contract you want to generate. Be specific about functionality, features, and requirements..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[120px] resize-none"
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            {isGenerating ? "Generating Contract..." : "Generate Contract"}
          </Button>
          <Badge variant="secondary" className="text-xs">
            Powered by AI
          </Badge>
        </div>
      </div>

      {/* Quick Templates */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-foreground">Quick Start Templates</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contractTemplates.map((template) => (
            <Card
              key={template.id}
              className="cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => handleTemplateSelect(template)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-2">
                  <div className="text-primary">{template.icon}</div>
                  <CardTitle className="text-sm">{template.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-xs">{template.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Generated Contract */}
      {(hasGenerated || generatedCode) && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-md font-medium text-foreground">Generated Contract</h4>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={handleUpload}>
                <Upload className="mr-2 h-4 w-4" />
                Upload
              </Button>
              <div className="relative">
                <Button variant="outline" size="sm" onClick={handleCopyCode}>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Code
                </Button>
                {copyFeedback && (
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                    {copyFeedback}
                  </div>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={handleAnalyzeGenerated} disabled={isAnalyzing}>
                <TrendingUp className="mr-2 h-4 w-4" />
                {isAnalyzing ? "Analyzing..." : "Run Analysis"}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden" style={{ height: "400px" }}>
            <MonacoEditor value={generatedCode} onChange={setGeneratedCode} language="rust" theme="vs-dark" />
          </div>

          {analysisResults && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Analysis Results</span>
                  <Badge variant={analysisResults.securityScore >= 80 ? "default" : "secondary"}>
                    Security: {analysisResults.securityScore}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {analysisResults.issues.length === 0 ? (
                  <div className="text-center py-4">
                    <div className="text-green-500 text-xl mb-2">✓</div>
                    <p className="text-foreground font-medium">Generated code looks great!</p>
                    <p className="text-muted-foreground text-sm">No issues detected.</p>
                  </div>
                ) : (
                  analysisResults.issues.map((issue: any, index: number) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-start space-x-3">
                        {issue.severity === "error" ? (
                          <AlertCircle className="h-4 w-4 text-destructive mt-0.5" />
                        ) : issue.severity === "warning" ? (
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                        ) : (
                          <Info className="h-4 w-4 text-blue-500 mt-0.5" />
                        )}
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="text-xs">
                                Line {issue.line}
                              </Badge>
                              <span className="text-sm font-medium">{issue.message}</span>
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
                          <p className="text-xs text-muted-foreground">{issue.suggestion}</p>
                          {issue.fixCode && (
                            <div className="bg-muted p-2 rounded text-xs font-mono">{issue.fixCode}</div>
                          )}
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
      )}
    </div>
  )
}
