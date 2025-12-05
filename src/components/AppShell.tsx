import { ReactNode } from 'react'
import { Menu, X, Bot, Microscope, Wallet, LayoutDashboard } from 'lucide-react'
import { useState } from 'react'
import { WalletConnect } from './WalletConnect'

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio'

interface AppShellProps {
  children: ReactNode
  currentView: View
  onNavigate: (view: View) => void
}

export function AppShell({ children, currentView, onNavigate }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'trading' as View, label: 'AI Trading', icon: Bot },
    { id: 'desci' as View, label: 'DeSci', icon: Microscope },
    { id: 'portfolio' as View, label: 'Portfolio', icon: Wallet },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-surface bg-bg/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-lg bg-gradient-to-br from-accent to-primary p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-bg">
                  <Bot className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gradient">Abstract AI</h1>
                <p className="text-xs text-text-secondary">Financial Suite</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-accent shadow-button'
                        : 'text-text-secondary hover:bg-surface hover:text-text'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </nav>

            {/* Wallet Connect */}
            <div className="flex items-center gap-4">
              <WalletConnect />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden rounded-md p-2 text-text-secondary hover:bg-surface hover:text-text"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-surface bg-surface/50 backdrop-blur-lg md:hidden">
            <nav className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-accent shadow-button'
                        : 'text-text-secondary hover:bg-surface hover:text-text'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface bg-surface/30 mt-20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              © 2024 Abstract AI Financial Suite. Built on Abstract Testnet.
            </p>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                Chain ID: 11124
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}