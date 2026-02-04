"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BitkeyIcon, BitcoinIcon, ArrowLeftIcon, ShieldIcon, CheckCircleIcon } from "@/components/icons"

interface ConfirmSetupModalProps {
  percentage: number
  onConfirm: () => void
  onBack: () => void
}

export function ConfirmSetupModal({ percentage, onConfirm, onBack }: ConfirmSetupModalProps) {
  const currentBalance = 0.4821
  const currentBalanceUsd = 47892.14
  const bitkeyAmount = (currentBalance * percentage / 100).toFixed(4)
  const bitkeyUsd = (currentBalanceUsd * percentage / 100).toFixed(2)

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
            <h2 className="text-xl font-semibold text-foreground">Confirm Setup</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Review your Bitkey auto-transfer settings
            </p>
          </div>

          {/* Summary */}
          <div className="p-6 space-y-4">
            {/* Transfer Amount */}
            <div className="p-4 bg-secondary rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">Auto-transfer rate</span>
                <span className="text-lg font-semibold text-foreground">{percentage}%</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <BitcoinIcon className="w-5 h-5 text-foreground" />
                  <span className="text-sm text-muted-foreground">Square</span>
                </div>
                <div className="flex-1 h-px bg-border" />
                <div className="flex items-center gap-2">
                  <BitkeyIcon className="w-5 h-5" />
                  <span className="text-sm text-muted-foreground">Bitkey</span>
                </div>
              </div>
            </div>

            {/* Initial Transfer */}
            <div className="p-4 bg-secondary border border-border rounded-lg">
              <h4 className="text-sm font-medium text-foreground mb-2">Initial Transfer</h4>
              <p className="text-sm text-muted-foreground mb-3">
                When you confirm, {bitkeyAmount} BTC (${bitkeyUsd}) will be transferred to your Bitkey wallet.
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldIcon className="w-4 h-4" />
                <span>This transaction requires Bitkey device approval</span>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">What happens next</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    {percentage}% of future Bitcoin conversions will automatically transfer to Bitkey
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Transfers occur daily at midnight PST
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    You can pause or change settings anytime from your dashboard
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border bg-secondary/30">
            <Button 
              onClick={onConfirm} 
              className="w-full bg-foreground text-background hover:bg-foreground/90"
              size="lg"
            >
              Confirm & Activate
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Standard network fees apply for transfers
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
