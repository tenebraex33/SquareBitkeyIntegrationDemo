"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BitkeyIcon, CheckCircleIcon } from "@/components/icons"

interface SuccessModalProps {
  percentage: number
  onComplete: () => void
}

export function SuccessModal({ percentage, onComplete }: SuccessModalProps) {
  const [showCheck, setShowCheck] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCheck(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg shadow-lg">
        <CardContent className="p-8 text-center">
          {/* Success Animation */}
          <div className="relative mb-6 inline-flex">
            <div className={`w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center transition-all duration-500 ${showCheck ? "scale-100" : "scale-0"}`}>
              <CheckCircleIcon className="w-10 h-10 text-green-600" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-lg bg-foreground flex items-center justify-center transition-all duration-500 delay-300 ${showCheck ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}>
              <BitkeyIcon className="w-5 h-5" />
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Bitkey Connected
          </h2>
          <p className="text-muted-foreground mb-6">
            Your automatic Bitcoin transfers are now active
          </p>

          {/* Summary Card */}
          <div className="p-4 bg-secondary rounded-lg text-left mb-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Transfer rate</span>
                <span className="text-sm font-medium text-foreground">{percentage}% to Bitkey</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Frequency</span>
                <span className="text-sm font-medium text-foreground">Daily at midnight PST</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                  Active
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <Button 
            onClick={onComplete} 
            className="w-full bg-foreground text-background hover:bg-foreground/90"
            size="lg"
          >
            Go to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
