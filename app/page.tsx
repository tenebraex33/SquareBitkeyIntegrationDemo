"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { BitcoinDashboard } from "@/components/screens/bitcoin-dashboard"
import { BitcoinDashboardConnected } from "@/components/screens/bitcoin-dashboard-connected"
import { BitkeyIntroModal } from "@/components/screens/bitkey-intro-modal"
import { BitkeyPairingModal } from "@/components/screens/bitkey-pairing-modal"
import { TransferConfigModal } from "@/components/screens/transfer-config-modal"
import { ConfirmSetupModal } from "@/components/screens/confirm-setup-modal"
import { SuccessModal } from "@/components/screens/success-modal"

type FlowStep = "none" | "intro" | "pairing" | "config" | "confirm" | "success"

export default function SquareBitkeyDemo() {
  const [flowStep, setFlowStep] = useState<FlowStep>("none")
  const [isConnected, setIsConnected] = useState(false)
  const [transferPercentage, setTransferPercentage] = useState(50)

  const handleSetupBitkey = () => {
    setFlowStep("intro")
  }

  const handleIntroBack = () => {
    setFlowStep("none")
  }

  const handleIntroContinue = () => {
    setFlowStep("pairing")
  }

  const handlePairingBack = () => {
    setFlowStep("intro")
  }

  const handlePairingComplete = () => {
    setFlowStep("config")
  }

  const handleConfigBack = () => {
    setFlowStep("pairing")
  }

  const handleConfigContinue = (percentage: number) => {
    setTransferPercentage(percentage)
    setFlowStep("confirm")
  }

  const handleConfirmBack = () => {
    setFlowStep("config")
  }

  const handleConfirm = () => {
    setFlowStep("success")
  }

  const handleComplete = () => {
    setFlowStep("none")
    setIsConnected(true)
  }

  const handleEditSettings = () => {
    setFlowStep("config")
  }

  const handleRestart = () => {
    setIsConnected(false)
    setFlowStep("none")
    setTransferPercentage(50)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Demo Header */}
      <header className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-lg font-semibold text-foreground">Square + Bitkey Integration Demo</h1>
            <p className="text-sm text-muted-foreground">
              Merchant dashboard flow for automatic Bitcoin self-custody
            </p>
          </div>
          <div className="flex items-center gap-4">
            {isConnected && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                Bitkey Connected
              </div>
            )}
            <button
              type="button"
              onClick={handleRestart}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard Layout */}
      <div className="flex-1 flex">
        <DashboardSidebar activeItem={isConnected ? "bitkey" : "bitcoin"} bitkeyConnected={isConnected} />
        
        {isConnected ? (
          <BitcoinDashboardConnected 
            percentage={transferPercentage} 
            onEditSettings={handleEditSettings}
          />
        ) : (
          <BitcoinDashboard onSetupBitkey={handleSetupBitkey} />
        )}
      </div>

      {/* Modal Flow */}
      {flowStep === "intro" && (
        <BitkeyIntroModal onBack={handleIntroBack} onContinue={handleIntroContinue} />
      )}
      
      {flowStep === "pairing" && (
        <BitkeyPairingModal onBack={handlePairingBack} onComplete={handlePairingComplete} />
      )}
      
      {flowStep === "config" && (
        <TransferConfigModal onBack={handleConfigBack} onContinue={handleConfigContinue} />
      )}
      
      {flowStep === "confirm" && (
        <ConfirmSetupModal 
          percentage={transferPercentage} 
          onBack={handleConfirmBack} 
          onConfirm={handleConfirm} 
        />
      )}
      
      {flowStep === "success" && (
        <SuccessModal percentage={transferPercentage} onComplete={handleComplete} />
      )}
    </div>
  )
}
