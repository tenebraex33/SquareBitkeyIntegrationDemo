"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BitcoinIcon, TrendingUpIcon, ChevronRightIcon, BitkeyIcon } from "@/components/icons"

interface BitcoinDashboardProps {
  onSetupBitkey: () => void
}

export function BitcoinDashboard({ onSetupBitkey }: BitcoinDashboardProps) {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Bitcoin</h1>
          <p className="text-muted-foreground mt-1">Manage your Bitcoin holdings and conversions</p>
        </div>

        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Bitcoin Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">0.4821</span>
                <span className="text-muted-foreground">BTC</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">$47,892.14 USD</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">This Week&apos;s Conversions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">0.0234</span>
                <span className="text-muted-foreground">BTC</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUpIcon className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">+12% from last week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Conversion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">10%</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">of daily sales converted to BTC</p>
            </CardContent>
          </Card>
        </div>

        {/* Bitkey Integration Promo */}
        <Card className="mb-8 border-border bg-secondary/30">
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl bg-foreground flex items-center justify-center flex-shrink-0">
                <BitkeyIcon className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Secure your Bitcoin with Bitkey
                </h3>
                <p className="text-muted-foreground text-sm mb-4 max-w-xl">
                  Automatically move a portion of your Bitcoin sales to self-custody with Bitkey hardware wallet. 
                  You control your keys, your business keeps its Bitcoin secure.
                </p>
                <div className="flex items-center gap-4">
                  <Button onClick={onSetupBitkey} className="bg-foreground text-background hover:bg-foreground/90">
                    Set up Bitkey
                    <ChevronRightIcon className="w-4 h-4 ml-1" />
                  </Button>
                  <Button variant="ghost" className="text-muted-foreground">
                    Learn more
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "conversion", amount: "0.0052", usd: "$516.48", date: "Today, 2:34 PM" },
                { type: "conversion", amount: "0.0048", usd: "$476.64", date: "Today, 11:20 AM" },
                { type: "conversion", amount: "0.0061", usd: "$605.73", date: "Yesterday, 6:15 PM" },
                { type: "conversion", amount: "0.0039", usd: "$387.27", date: "Yesterday, 1:42 PM" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <BitcoinIcon className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Sales Conversion</p>
                      <p className="text-xs text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">+{activity.amount} BTC</p>
                    <p className="text-xs text-muted-foreground">{activity.usd}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
