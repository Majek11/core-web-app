"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Rocket, Wallet, CheckCircle, AlertCircle, ExternalLink, Copy } from "lucide-react"

interface DeploymentResult {
  success: boolean
  transactionHash?: string
  packageId?: string
  error?: string
  gasUsed?: number
  timestamp: string
}

export default function DeployPage() {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")
  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentResult, setDeploymentResult] = useState<DeploymentResult | null>(null)
  const [contractCode, setContractCode] = useState(`module 0x1::simple_nft {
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
}`)

  const connectWallet = async () => {
    try {
      // Mock wallet connection - in real implementation, use @mysten/wallet-adapter
      setIsConnected(true)
      setWalletAddress("0x1234567890abcdef1234567890abcdef12345678")
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setWalletAddress("")
  }

  const deployContract = async () => {
    if (!isConnected) return

    setIsDeploying(true)
    setDeploymentResult(null)

    try {
      // Mock deployment - in real implementation, use Sui SDK
      await new Promise((resolve) => setTimeout(resolve, 3000))

      const mockResult: DeploymentResult = {
        success: true,
        transactionHash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
        packageId: "0x9876543210fedcba9876543210fedcba98765432",
        gasUsed: 1250000,
        timestamp: new Date().toISOString(),
      }

      setDeploymentResult(mockResult)
    } catch (error) {
      setDeploymentResult({
        success: false,
        error: "Deployment failed: " + (error as Error).message,
        timestamp: new Date().toISOString(),
      })
    }

    setIsDeploying(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <Rocket className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Deploy Contract</h1>
          <p className="text-muted-foreground">Deploy your Move smart contract to the Sui blockchain</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wallet Connection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wallet className="h-5 w-5" />
              <span>Wallet Connection</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isConnected ? (
              <div className="text-center py-6">
                <Wallet className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">Connect your Sui wallet to deploy contracts</p>
                <Button onClick={connectWallet} className="w-full">
                  Connect Sui Wallet
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium">Wallet Connected</span>
                </div>
                <div className="space-y-2">
                  <Label>Address</Label>
                  <div className="flex items-center space-x-2">
                    <Input value={walletAddress} readOnly className="font-mono text-sm" />
                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(walletAddress)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Button variant="outline" onClick={disconnectWallet} className="w-full bg-transparent">
                  Disconnect Wallet
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Deployment Status */}
        <Card>
          <CardHeader>
            <CardTitle>Deployment Status</CardTitle>
          </CardHeader>
          <CardContent>
            {!deploymentResult ? (
              <div className="text-center py-6">
                <Rocket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Ready to deploy your contract</p>
              </div>
            ) : (
              <div className="space-y-4">
                {deploymentResult.success ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium text-green-500">Deployment Successful!</span>
                    </div>

                    <div className="space-y-2">
                      <Label>Transaction Hash</Label>
                      <div className="flex items-center space-x-2">
                        <Input value={deploymentResult.transactionHash} readOnly className="font-mono text-xs" />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => copyToClipboard(deploymentResult.transactionHash!)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Package ID</Label>
                      <div className="flex items-center space-x-2">
                        <Input value={deploymentResult.packageId} readOnly className="font-mono text-xs" />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => copyToClipboard(deploymentResult.packageId!)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Gas Used:</span>
                      <Badge variant="secondary">{deploymentResult.gasUsed?.toLocaleString()} MIST</Badge>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <span className="font-medium text-destructive">Deployment Failed</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{deploymentResult.error}</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Contract Code */}
      <Card>
        <CardHeader>
          <CardTitle>Contract Code</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={contractCode}
            onChange={(e) => setContractCode(e.target.value)}
            className="font-mono text-sm min-h-[300px]"
            placeholder="Enter your Move contract code here..."
          />
        </CardContent>
      </Card>

      {/* Deploy Button */}
      <div className="flex justify-center">
        <Button
          onClick={deployContract}
          disabled={!isConnected || isDeploying || !contractCode.trim()}
          size="lg"
          className="px-8"
        >
          <Rocket className="mr-2 h-5 w-5" />
          {isDeploying ? "Deploying..." : "Deploy to Sui"}
        </Button>
      </div>

      {/* Integration Guide */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium">Required Dependencies</h4>
            <div className="bg-muted p-3 rounded font-mono text-sm">
              npm install @mysten/sui.js @mysten/wallet-adapter-react
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="font-medium">Supported Wallets</h4>
            <div className="grid grid-cols-2 gap-2">
              <Badge variant="outline">Sui Wallet</Badge>
              <Badge variant="outline">Suiet</Badge>
              <Badge variant="outline">Ethos Wallet</Badge>
              <Badge variant="outline">Martian Wallet</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
