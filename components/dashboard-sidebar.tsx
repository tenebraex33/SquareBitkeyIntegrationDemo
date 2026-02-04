"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  PersonIcon,
  SearchIcon,
  HomeIcon,
  ItemsIcon,
  PaymentsIcon,
  BitcoinIcon,
  GlobeIcon,
  CustomersIcon,
  ReportsIcon,
  StaffIcon,
  SettingsIcon,
  TakePaymentIcon,
  BellIcon,
  ShoppingBagIcon,
  HelpIcon,
  ChevronDownIcon,
  BitkeyIcon,
} from "@/components/icons"

interface DashboardSidebarProps {
  activeItem?: string
  onNavigate?: (item: string) => void
  bitkeyConnected?: boolean
}

const navItems = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "items", label: "Items & services", icon: ItemsIcon },
  { id: "payments", label: "Payments & invoices", icon: PaymentsIcon },
  { id: "bitcoin", label: "Bitcoin", icon: BitcoinIcon, hasSubmenu: true },
  { id: "online", label: "Online", icon: GlobeIcon },
  { id: "customers", label: "Customers", icon: CustomersIcon },
  { id: "reports", label: "Reports", icon: ReportsIcon },
  { id: "staff", label: "Staff", icon: StaffIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
]

const bitcoinSubItems = [
  { id: "bitkey", label: "Your Bitkey", icon: BitkeyIcon },
]

export function DashboardSidebar({ activeItem = "bitcoin", onNavigate, bitkeyConnected = false }: DashboardSidebarProps) {
  const [bitcoinExpanded, setBitcoinExpanded] = useState(true)
  
  const isBitcoinActive = activeItem === "bitcoin" || activeItem === "bitkey"
  const showBitkeySubmenu = bitkeyConnected && bitcoinExpanded

  return (
    <aside className="w-64 bg-background border-r border-border flex flex-col h-full">
      {/* My Business Header */}
      <div className="px-4 pt-4 pb-2">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
        >
          <PersonIcon className="w-5 h-5 text-foreground" />
          <span className="text-sm font-medium text-foreground">My Business</span>
        </button>
      </div>
      
      {/* Search */}
      <div className="px-4 pb-3">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg border border-border bg-background hover:bg-muted/50 transition-colors"
        >
          <SearchIcon className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Search</span>
        </button>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-4 overflow-y-auto">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeItem === item.id || (item.id === "bitcoin" && isBitcoinActive)
            const showSubmenu = item.hasSubmenu && showBitkeySubmenu && item.id === "bitcoin"
            
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (item.hasSubmenu) {
                      setBitcoinExpanded(!bitcoinExpanded)
                      onNavigate?.(item.id)
                    } else {
                      onNavigate?.(item.id)
                    }
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                    isActive
                      ? "text-foreground font-medium"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {item.id === "bitcoin" ? (
                    <Icon className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.hasSubmenu && (
                    <ChevronDownIcon 
                      className={cn(
                        "w-4 h-4 transition-transform",
                        bitcoinExpanded ? "rotate-180" : ""
                      )} 
                    />
                  )}
                </button>
                
                {/* Bitcoin Submenu */}
                {showSubmenu && (
                  <ul className="mt-0.5 ml-8 space-y-0.5">
                    {bitcoinSubItems.map((subItem) => {
                      const SubIcon = subItem.icon
                      const isSubActive = activeItem === subItem.id
                      return (
                        <li key={subItem.id}>
                          <button
                            type="button"
                            onClick={() => onNavigate?.(subItem.id)}
                            className={cn(
                              "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                              isSubActive
                                ? "text-foreground font-medium bg-muted"
                                : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                            )}
                          >
                            <SubIcon className="w-4 h-4" />
                            <span>{subItem.label}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
      
      {/* Take Payment Button */}
      <div className="px-4 py-4">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
        >
          <TakePaymentIcon className="w-5 h-5 text-foreground" />
          <span className="text-sm font-medium text-foreground">Take payment</span>
        </button>
      </div>
      
      {/* Bottom Icons */}
      <div className="px-4 pb-4 flex items-center justify-center gap-6 border-t border-border pt-4">
        <button type="button" className="p-2 rounded-lg hover:bg-muted/50 transition-colors">
          <BellIcon className="w-5 h-5 text-foreground/70" />
        </button>
        <button type="button" className="p-2 rounded-lg hover:bg-muted/50 transition-colors">
          <ShoppingBagIcon className="w-5 h-5 text-foreground/70" />
        </button>
        <button type="button" className="p-2 rounded-lg hover:bg-muted/50 transition-colors">
          <HelpIcon className="w-5 h-5 text-foreground/70" />
        </button>
      </div>
    </aside>
  )
}
