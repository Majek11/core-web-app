"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ContractEditor } from "@/components/contract-editor"
import { ContractGenerator } from "@/components/contract-generator"

export function AnalyzeContract() {
  return (
    <div className="p-6 h-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Analyze Contract</h1>
        <p className="text-muted-foreground">
          Upload or generate Sui Move smart contracts and analyze them for vulnerabilities
        </p>
      </div>

      <Tabs defaultValue="editor" className="h-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="editor">Paste/Upload Contract</TabsTrigger>
          <TabsTrigger value="generator">Generate via Prompt</TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="mt-6 h-full">
          <ContractEditor />
        </TabsContent>

        <TabsContent value="generator" className="mt-6 h-full">
          <ContractGenerator />
        </TabsContent>
      </Tabs>
    </div>
  )
}
