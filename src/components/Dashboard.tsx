import { TrendingUp, Bot, Microscope, Wallet, ArrowRight, Zap } from 'lucide-react'

interface DashboardProps {
  onNavigate: (view: 'trading' | 'desci' | 'portfolio') => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Total Portfolio', value: '$12,458.32', change: '+12.5%', positive: true },
    { label: 'Active Bots', value: '3', change: '2 profitable', positive: true },
    { label: 'DeSci Rewards', value: '245 ABS', change: '+18 today', positive: true },
    { label: 'Monthly ROI', value: '8.4%', change: '+2.1%', positive: true },
  ]

  const features = [
    {
      icon: Bot,
      title: 'AI Trading Bots',
      description: 'Automated trading strategies powered by advanced AI algorithms',
      action: 'Manage Bots',
      view: 'trading' as const,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Microscope,
      title: 'DeSci Contributions',
      description: 'Earn rewards by contributing to decentralized scientific research',
      action: 'Browse Projects',
      view: 'desci' as const,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Wallet,
      title: 'Portfolio Management',
      description: 'Track your assets, rewards, and transaction history',
      action: 'View Portfolio',
      view: 'portfolio' as const,
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-surface to-surface p-8 sm:p-12 border border-primary/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-accent">Quantum Blockchain Simplified</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">One-Tap</span> Passive Income
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mb-6">
            Automated AI-driven financial strategies and decentralized science contributions on Abstract Testnet
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('trading')}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-primary px-6 py-3 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
            >
              Start Trading
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('desci')}
              className="flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/5 px-6 py-3 text-sm font-medium text-accent transition-all hover:bg-accent/10"
            >
              Explore DeSci
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm hover:border-primary/30 transition-all card-glow"
          >
            <p className="text-sm text-text-secondary mb-1">{stat.label}</p>
            <p className="text-2xl font-bold mb-2">{stat.value}</p>
            <p className={`text-sm ${stat.positive ? 'text-accent' : 'text-error'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={index}
              className="group rounded-xl border border-surface bg-surface/50 p-6 backdrop-blur-sm hover:border-primary/30 transition-all card-glow cursor-pointer"
              onClick={() => onNavigate(feature.view)}
            >
              <div className={`inline-flex rounded-lg bg-gradient-to-br ${feature.color} p-3 mb-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-text-secondary mb-4">{feature.description}</p>
              <button className="flex items-center gap-2 text-sm font-medium text-accent group-hover:gap-3 transition-all">
                {feature.action}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border border-surface bg-surface/50 p-6 backdrop-blur-sm">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { type: 'Trade', desc: 'AI Bot #1 executed buy order', time: '2 min ago', status: 'success' },
            { type: 'DeSci', desc: 'Contributed 2.5 hours compute', time: '1 hour ago', status: 'success' },
            { type: 'Reward', desc: 'Earned 12 ABS tokens', time: '3 hours ago', status: 'success' },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-bg p-4 hover:bg-surface/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full ${activity.status === 'success' ? 'bg-accent' : 'bg-warning'}`}></div>
                <div>
                  <p className="text-sm font-medium">{activity.type}</p>
                  <p className="text-xs text-text-secondary">{activity.desc}</p>
                </div>
              </div>
              <span className="text-xs text-text-secondary">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}