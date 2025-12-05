import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react'

export function Portfolio() {
  const assets = [
    { symbol: 'ABS', name: 'Abstract Token', balance: '1,245.50', value: '$2,491.00', change: 12.5 },
    { symbol: 'ETH', name: 'Ethereum', balance: '2.45', value: '$5,890.00', change: 8.2 },
    { symbol: 'USDC', name: 'USD Coin', balance: '4,077.32', value: '$4,077.32', change: 0.1 },
  ]

  const transactions = [
    { type: 'Reward', desc: 'DeSci contribution reward', amount: '+12 ABS', time: '2 hours ago', status: 'completed' },
    { type: 'Trade', desc: 'AI Bot #1 - Buy ETH', amount: '-500 USDC', time: '5 hours ago', status: 'completed' },
    { type: 'Trade', desc: 'AI Bot #2 - Sell BTC', amount: '+1,200 USDC', time: '1 day ago', status: 'completed' },
    { type: 'Deposit', desc: 'Wallet deposit', amount: '+2,000 USDC', time: '2 days ago', status: 'completed' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Portfolio</h1>
        <p className="text-text-secondary">Track your assets and transaction history</p>
      </div>

      {/* Total Balance */}
      <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/20 via-surface to-surface p-8 backdrop-blur-sm card-glow">
        <p className="text-sm text-text-secondary mb-2">Total Portfolio Value</p>
        <p className="text-4xl font-bold mb-4">$12,458.32</p>
        <div className="flex items-center gap-2 text-accent">
          <TrendingUp className="h-5 w-5" />
          <span className="text-lg font-medium">+$1,245.50 (11.2%)</span>
          <span className="text-sm text-text-secondary">Last 30 days</span>
        </div>
      </div>

      {/* Assets */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Assets</h2>
        <div className="space-y-3">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="rounded-xl border border-surface bg-surface/50 p-6 backdrop-blur-sm hover:border-primary/30 transition-all card-glow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary text-bg font-bold">
                    {asset.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-semibold">{asset.symbol}</h3>
                    <p className="text-sm text-text-secondary">{asset.name}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold">{asset.balance} {asset.symbol}</p>
                  <p className="text-sm text-text-secondary">{asset.value}</p>
                  <div className={`flex items-center justify-end gap-1 text-sm ${
                    asset.change > 0 ? 'text-accent' : 'text-error'
                  }`}>
                    {asset.change > 0 ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    <span>{Math.abs(asset.change)}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="rounded-xl border border-surface bg-surface/50 backdrop-blur-sm overflow-hidden">
          <div className="divide-y divide-surface">
            {transactions.map((tx, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-6 hover:bg-surface/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`rounded-full p-2 ${
                    tx.type === 'Reward' ? 'bg-accent/10' :
                    tx.type === 'Trade' ? 'bg-blue-500/10' :
                    'bg-purple-500/10'
                  }`}>
                    {tx.type === 'Reward' ? (
                      <TrendingUp className="h-5 w-5 text-accent" />
                    ) : tx.type === 'Trade' ? (
                      <ArrowUpRight className="h-5 w-5 text-blue-400" />
                    ) : (
                      <Wallet className="h-5 w-5 text-purple-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{tx.type}</p>
                    <p className="text-sm text-text-secondary">{tx.desc}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`font-medium ${
                    tx.amount.startsWith('+') ? 'text-accent' : 'text-text'
                  }`}>
                    {tx.amount}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-text-secondary">
                    <Clock className="h-3 w-3" />
                    {tx.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}