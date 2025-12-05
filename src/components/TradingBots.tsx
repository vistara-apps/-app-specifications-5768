import { useState } from 'react'
import { Bot, Plus, Play, Pause, TrendingUp, Settings, Trash2 } from 'lucide-react'

interface TradingBot {
  id: string
  name: string
  strategy: string
  status: 'active' | 'paused' | 'stopped'
  allocation: string
  profit: string
  profitPercent: number
  trades: number
}

export function TradingBots() {
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'Momentum Trader',
      strategy: 'Trend Following',
      status: 'active',
      allocation: '$5,000',
      profit: '+$420.50',
      profitPercent: 8.41,
      trades: 127,
    },
    {
      id: '2',
      name: 'Arbitrage Hunter',
      strategy: 'Cross-Exchange Arbitrage',
      status: 'active',
      allocation: '$3,500',
      profit: '+$245.30',
      profitPercent: 7.01,
      trades: 89,
    },
    {
      id: '3',
      name: 'Mean Reversion',
      strategy: 'Statistical Arbitrage',
      status: 'paused',
      allocation: '$2,000',
      profit: '+$85.20',
      profitPercent: 4.26,
      trades: 45,
    },
  ])

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newBot, setNewBot] = useState({
    name: '',
    strategy: 'trend-following',
    allocation: '',
  })

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active'
        }
      }
      return bot
    }))
  }

  const deleteBot = (id: string) => {
    setBots(bots.filter(bot => bot.id !== id))
  }

  const createBot = () => {
    if (!newBot.name || !newBot.allocation) return

    const bot: TradingBot = {
      id: Date.now().toString(),
      name: newBot.name,
      strategy: newBot.strategy === 'trend-following' ? 'Trend Following' : 
                newBot.strategy === 'arbitrage' ? 'Cross-Exchange Arbitrage' : 'Statistical Arbitrage',
      status: 'paused',
      allocation: `$${newBot.allocation}`,
      profit: '$0.00',
      profitPercent: 0,
      trades: 0,
    }

    setBots([...bots, bot])
    setShowCreateModal(false)
    setNewBot({ name: '', strategy: 'trend-following', allocation: '' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Trading Bots</h1>
          <p className="text-text-secondary">Automated trading strategies powered by AI</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
        >
          <Plus className="h-4 w-4" />
          Create Bot
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Total Allocated</p>
          <p className="text-2xl font-bold">$10,500</p>
        </div>
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Total Profit</p>
          <p className="text-2xl font-bold text-accent">+$751.00</p>
        </div>
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Active Bots</p>
          <p className="text-2xl font-bold">{bots.filter(b => b.status === 'active').length}</p>
        </div>
      </div>

      {/* Bots List */}
      <div className="space-y-4">
        {bots.map((bot) => (
          <div
            key={bot.id}
            className="rounded-xl border border-surface bg-surface/50 p-6 backdrop-blur-sm hover:border-primary/30 transition-all card-glow"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`rounded-lg p-3 ${
                  bot.status === 'active' ? 'bg-accent/10' : 'bg-surface'
                }`}>
                  <Bot className={`h-6 w-6 ${
                    bot.status === 'active' ? 'text-accent' : 'text-text-secondary'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{bot.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      bot.status === 'active' ? 'bg-accent/10 text-accent' :
                      bot.status === 'paused' ? 'bg-warning/10 text-warning' :
                      'bg-surface text-text-secondary'
                    }`}>
                      {bot.status}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{bot.strategy}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-text-secondary">
                      Allocation: <span className="text-text font-medium">{bot.allocation}</span>
                    </span>
                    <span className="text-text-secondary">
                      Trades: <span className="text-text font-medium">{bot.trades}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    bot.profitPercent > 0 ? 'text-accent' : 'text-error'
                  }`}>
                    {bot.profit}
                  </p>
                  <p className={`text-sm ${
                    bot.profitPercent > 0 ? 'text-accent' : 'text-error'
                  }`}>
                    {bot.profitPercent > 0 ? '+' : ''}{bot.profitPercent.toFixed(2)}%
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleBotStatus(bot.id)}
                    className={`rounded-lg p-2 transition-all ${
                      bot.status === 'active'
                        ? 'bg-warning/10 text-warning hover:bg-warning/20'
                        : 'bg-accent/10 text-accent hover:bg-accent/20'
                    }`}
                  >
                    {bot.status === 'active' ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                  <button className="rounded-lg bg-surface p-2 text-text-secondary hover:bg-bg hover:text-text transition-all">
                    <Settings className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteBot(bot.id)}
                    className="rounded-lg bg-error/10 p-2 text-error hover:bg-error/20 transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-surface bg-surface/95 p-6 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Create Trading Bot</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bot Name</label>
                <input
                  type="text"
                  value={newBot.name}
                  onChange={(e) => setNewBot({ ...newBot, name: e.target.value })}
                  placeholder="e.g., Momentum Trader"
                  className="w-full rounded-lg border border-surface bg-bg px-4 py-2 text-text placeholder:text-text-secondary focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Strategy</label>
                <select
                  value={newBot.strategy}
                  onChange={(e) => setNewBot({ ...newBot, strategy: e.target.value })}
                  className="w-full rounded-lg border border-surface bg-bg px-4 py-2 text-text focus:border-accent focus:outline-none"
                >
                  <option value="trend-following">Trend Following</option>
                  <option value="arbitrage">Cross-Exchange Arbitrage</option>
                  <option value="mean-reversion">Statistical Arbitrage</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Initial Allocation ($)</label>
                <input
                  type="number"
                  value={newBot.allocation}
                  onChange={(e) => setNewBot({ ...newBot, allocation: e.target.value })}
                  placeholder="1000"
                  className="w-full rounded-lg border border-surface bg-bg px-4 py-2 text-text placeholder:text-text-secondary focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={createBot}
                  className="flex-1 rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
                >
                  Create Bot
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 rounded-lg border border-surface bg-surface px-4 py-2 text-sm font-medium text-text hover:bg-bg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}