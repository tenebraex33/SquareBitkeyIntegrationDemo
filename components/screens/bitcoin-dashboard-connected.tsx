"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BitcoinIcon, TrendingUpIcon, BitkeyIcon, SettingsIcon, ExternalLinkIcon, LockIcon } from "@/components/icons"

interface BitcoinDashboardConnectedProps {
  percentage: number
  onEditSettings: () => void
}

export function BitcoinDashboardConnected({ percentage, onEditSettings }: BitcoinDashboardConnectedProps) {
  const totalBalance = 0.4821
  const totalBalanceUsd = 47892.14
  const squareBalance = totalBalance * (100 - percentage) / 100
  const bitkeyBalance = totalBalance * percentage / 100

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Bitcoin</h1>
            <p className="text-muted-foreground mt-1">Manage your Bitcoin holdings and conversions</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
            Bitkey Connected
          </div>
        </div>

        {/* Balance Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Square Wallet */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <BitcoinIcon className="w-4 h-4" />
                  Square Wallet
                </CardTitle>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                  Quick access
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{squareBalance.toFixed(4)}</span>
                <span className="text-muted-foreground">BTC</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                ${(totalBalanceUsd * (100 - percentage) / 100).toFixed(2)} USD
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Buy
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Sell
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bitkey Wallet */}
          <Card className="border-border bg-secondary/30">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <BitkeyIcon className="w-4 h-4" />
                  Bitkey Self-Custody
                </CardTitle>
                <span className="text-xs text-foreground bg-foreground/10 px-2 py-1 rounded flex items-center gap-1">
                  <LockIcon className="w-3 h-3" />
                  Secured
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{bitkeyBalance.toFixed(4)}</span>
                <span className="text-muted-foreground">BTC</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                ${(totalBalanceUsd * percentage / 100).toFixed(2)} USD
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <ExternalLinkIcon className="w-4 h-4 mr-1" />
                  Open Bitkey App
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Auto-Transfer Settings */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-foreground flex items-center justify-center">
                  <BitkeyIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Auto-Transfer Active</h3>
                  <p className="text-sm text-muted-foreground">
                    {percentage}% of daily conversions transfer to Bitkey at midnight PST
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={onEditSettings}>
                <SettingsIcon className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
            
            {/* Transfer Progress Bar */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Distribution</span>
                <span className="text-muted-foreground">{100 - percentage}% Square / {percentage}% Bitkey</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden flex">
                <div 
                  className="h-full bg-foreground transition-all duration-300" 
                  style={{ width: `${100 - percentage}%` }}
                />
                <div 
                  className="h-full bg-foreground/40 transition-all duration-300" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Bitcoin Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold">${totalBalanceUsd.toLocaleString()}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{totalBalance} BTC combined</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">This Week&apos;s Conversions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold">0.0234</span>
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
              <CardTitle className="text-sm font-medium text-muted-foreground">Transferred to Bitkey</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold">{(0.0234 * percentage / 100).toFixed(4)}</span>
                <span className="text-muted-foreground">BTC</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">This week</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "bitkey", amount: "0.0026", usd: "$258.24", date: "Today, 12:01 AM", label: "Auto-transfer to Bitkey" },
                { type: "conversion", amount: "0.0052", usd: "$516.48", date: "Yesterday, 2:34 PM", label: "Sales Conversion" },
                { type: "bitkey", amount: "0.0024", usd: "$238.32", date: "Yesterday, 12:01 AM", label: "Auto-transfer to Bitkey" },
                { type: "conversion", amount: "0.0048", usd: "$476.64", date: "Jan 28, 11:20 AM", label: "Sales Conversion" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === "bitkey" ? "bg-foreground" : "bg-secondary"
                    }`}>
                      {activity.type === "bitkey" ? (
                        <BitkeyIcon className="w-5 h-5" />
                      ) : (
                        <BitcoinIcon className="w-5 h-5 text-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.label}</p>
                      <p className="text-xs text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      {activity.type === "bitkey" ? "-" : "+"}{activity.amount} BTC
                    </p>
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
