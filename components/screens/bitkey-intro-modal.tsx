"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BitkeyIcon, ShieldIcon, KeyIcon, RefreshIcon, ArrowLeftIcon } from "@/components/icons"

interface BitkeyIntroModalProps {
  onContinue: () => void
  onBack: () => void
}

export function BitkeyIntroModal({ onContinue, onBack }: BitkeyIntroModalProps) {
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
              Back to Bitcoin
            </button>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-foreground flex items-center justify-center">
                <BitkeyIcon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Connect Bitkey</h2>
                <p className="text-sm text-muted-foreground">Self-custody for your business</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-6 space-y-5">
            <p className="text-muted-foreground text-sm">
              Bitkey is a hardware wallet that gives your business true ownership of Bitcoin. 
              Set up automatic transfers from your Square Bitcoin balance to self-custody.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <ShieldIcon className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">2-of-3 Multisig Security</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Protected by your Bitkey device, phone app, and Bitkey servers
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <KeyIcon className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">No Seed Phrase Required</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Recover your wallet without memorizing 24 words
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <RefreshIcon className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">Automatic Transfers</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Choose what percentage of your Bitcoin moves to self-custody
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border bg-secondary/30">
            <Button 
              onClick={onContinue} 
              className="w-full bg-foreground text-background hover:bg-foreground/90"
              size="lg"
            >
              Continue
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              You&apos;ll need your Bitkey device to complete setup
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
