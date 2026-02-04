"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { BitkeyIcon, BitcoinIcon, ArrowLeftIcon, ArrowRightIcon } from "@/components/icons"

interface TransferConfigModalProps {
  onContinue: (percentage: number) => void
  onBack: () => void
}

export function TransferConfigModal({ onContinue, onBack }: TransferConfigModalProps) {
  const [percentage, setPercentage] = useState([50])
  
  // Mock data for calculations
  const currentBalance = 0.4821
  const currentBalanceUsd = 47892.14
  const weeklyConversions = 0.0234
  
  const bitkeyAmount = (currentBalance * percentage[0] / 100).toFixed(4)
  const squareAmount = (currentBalance * (100 - percentage[0]) / 100).toFixed(4)
  const bitkeyUsd = (currentBalanceUsd * percentage[0] / 100).toFixed(2)
  const squareUsd = (currentBalanceUsd * (100 - percentage[0]) / 100).toFixed(2)
  const weeklyToBitkey = (weeklyConversions * percentage[0] / 100).toFixed(4)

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
            <h2 className="text-xl font-semibold text-foreground">Configure Auto-Transfer</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Choose how much Bitcoin automatically moves to your Bitkey
            </p>
          </div>

          {/* Slider Section */}
          <div className="p-6">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">Transfer to Bitkey</span>
                <span className="text-2xl font-semibold text-foreground">{percentage[0]}%</span>
              </div>
              <Slider
                value={percentage}
                onValueChange={setPercentage}
                max={100}
                min={0}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Visual Split */}
            <div className="flex items-center gap-4 mb-6">
              {/* Square Wallet */}
              <div className="flex-1 p-4 bg-secondary rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <BitcoinIcon className="w-5 h-5 text-foreground" />
                  <span className="text-sm font-medium text-foreground">Square Wallet</span>
                </div>
                <p className="text-xl font-semibold text-foreground">{squareAmount} BTC</p>
                <p className="text-xs text-muted-foreground">${squareUsd} USD</p>
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-foreground transition-all duration-300" 
                    style={{ width: `${100 - percentage[0]}%` }}
                  />
                </div>
              </div>

              <ArrowRightIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />

              {/* Bitkey */}
              <div className="flex-1 p-4 bg-secondary border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <BitkeyIcon className="w-5 h-5" />
                  <span className="text-sm font-medium text-foreground">Bitkey</span>
                </div>
                <p className="text-xl font-semibold text-foreground">{bitkeyAmount} BTC</p>
                <p className="text-xs text-muted-foreground">${bitkeyUsd} USD</p>
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-foreground/60 transition-all duration-300" 
                    style={{ width: `${percentage[0]}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Projection */}
            <div className="p-4 bg-secondary/50 rounded-lg">
              <h4 className="text-sm font-medium text-foreground mb-2">Weekly Projection</h4>
              <p className="text-sm text-muted-foreground">
                Based on your current conversion rate, approximately <span className="font-medium text-foreground">{weeklyToBitkey} BTC</span> will be transferred to your Bitkey each week.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border bg-secondary/30">
            <Button 
              onClick={() => onContinue(percentage[0])} 
              className="w-full bg-foreground text-background hover:bg-foreground/90"
              size="lg"
            >
              Continue
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              You can change this setting anytime
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
