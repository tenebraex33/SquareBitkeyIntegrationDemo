"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BitkeyIcon, NfcIcon, CheckCircleIcon, ArrowLeftIcon } from "@/components/icons"

interface BitkeyPairingModalProps {
  onComplete: () => void
  onBack: () => void
}

export function BitkeyPairingModal({ onComplete, onBack }: BitkeyPairingModalProps) {
  const [status, setStatus] = useState<"waiting" | "connecting" | "connected">("waiting")

  useEffect(() => {
    if (status === "connecting") {
      const timer = setTimeout(() => {
        setStatus("connected")
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [status])

  useEffect(() => {
    if (status === "connected") {
      const timer = setTimeout(() => {
        onComplete()
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [status, onComplete])

  const handleSimulatePair = () => {
    setStatus("connecting")
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg shadow-lg">
        <CardContent className="p-0">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Back
            </button>
            <h2 className="text-xl font-semibold text-foreground">Pair Your Bitkey</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Hold your Bitkey device near your phone to connect
            </p>
          </div>

          {/* Pairing Visualization */}
          <div className="p-8 flex flex-col items-center">
            <div className="relative mb-8">
              {/* NFC Waves Animation */}
              {status === "waiting" || status === "connecting" ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`absolute w-32 h-32 rounded-full border-2 border-foreground/20 ${status === "connecting" ? "animate-ping" : ""}`} style={{ animationDuration: "2s" }} />
                  <div className={`absolute w-24 h-24 rounded-full border-2 border-foreground/30 ${status === "connecting" ? "animate-ping" : ""}`} style={{ animationDuration: "2s", animationDelay: "0.3s" }} />
                  <div className={`absolute w-16 h-16 rounded-full border-2 border-foreground/40 ${status === "connecting" ? "animate-ping" : ""}`} style={{ animationDuration: "2s", animationDelay: "0.6s" }} />
                </div>
              ) : null}
              
              {/* Bitkey Icon */}
              <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                status === "connected" 
                  ? "bg-green-100 text-green-600" 
                  : "bg-foreground"
              }`}>
                {status === "connected" ? (
                  <CheckCircleIcon className="w-10 h-10" />
                ) : (
                  <BitkeyIcon className="w-10 h-10" />
                )}
              </div>
            </div>

            {/* Status Text */}
            <div className="text-center mb-6">
              {status === "waiting" && (
                <>
                  <p className="font-medium text-foreground mb-1">Ready to pair</p>
                  <p className="text-sm text-muted-foreground">
                    Click below to simulate NFC pairing
                  </p>
                </>
              )}
              {status === "connecting" && (
                <>
                  <p className="font-medium text-foreground mb-1">Connecting...</p>
                  <p className="text-sm text-muted-foreground">
                    Establishing secure connection
                  </p>
                </>
              )}
              {status === "connected" && (
                <>
                  <p className="font-medium text-green-600 mb-1">Bitkey Connected</p>
                  <p className="text-sm text-muted-foreground">
                    Your device is ready for setup
                  </p>
                </>
              )}
            </div>

            {/* Instructions */}
            {status === "waiting" && (
              <div className="w-full space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <p className="text-sm text-foreground">Turn on your Bitkey device</p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <p className="text-sm text-foreground">Hold it near your phone&apos;s NFC area</p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <p className="text-sm text-foreground">Wait for the connection to complete</p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border bg-secondary/30">
            {status === "waiting" && (
              <Button 
                onClick={handleSimulatePair} 
                className="w-full bg-foreground text-background hover:bg-foreground/90"
                size="lg"
              >
                <NfcIcon className="w-5 h-5 mr-2" />
                Simulate NFC Pairing
              </Button>
            )}
            {status === "connecting" && (
              <Button disabled className="w-full" size="lg">
                <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin mr-2" />
                Connecting...
              </Button>
            )}
            {status === "connected" && (
              <Button disabled className="w-full bg-green-600 text-white" size="lg">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Connected
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
