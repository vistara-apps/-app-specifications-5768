import { useState } from 'react'
import { Wallet, LogOut, Copy, Check } from 'lucide-react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const [showMenu, setShowMenu] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (isConnected && address) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-accent shadow-button transition-all hover:bg-primary/20"
        >
          <Wallet className="h-4 w-4" />
          <span className="hidden sm:inline">{formatAddress(address)}</span>
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-2 w-64 rounded-lg border border-surface bg-bg shadow-card">
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Connected</span>
                <span className="flex items-center gap-1 text-xs text-accent">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  Active
                </span>
              </div>
              
              <div className="flex items-center justify-between rounded-md bg-surface p-2">
                <span className="text-sm font-mono">{formatAddress(address)}</span>
                <button
                  onClick={handleCopy}
                  className="rounded p-1 hover:bg-bg transition-colors"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-accent" />
                  ) : (
                    <Copy className="h-4 w-4 text-text-secondary" />
                  )}
                </button>
              </div>

              <button
                onClick={() => {
                  disconnect()
                  setShowMenu(false)
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-error/10 px-4 py-2 text-sm font-medium text-error transition-all hover:bg-error/20"
              >
                <LogOut className="h-4 w-4" />
                Disconnect
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
    >
      <Wallet className="h-4 w-4" />
      <span>Connect Wallet</span>
    </button>
  )
}