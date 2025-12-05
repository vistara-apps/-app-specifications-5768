import { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { TradingBots } from './components/TradingBots'
import { DeSci } from './components/DeSci'
import { Portfolio } from './components/Portfolio'

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio'

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />
      case 'trading':
        return <TradingBots />
      case 'desci':
        return <DeSci />
      case 'portfolio':
        return <Portfolio />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <AppShell currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </AppShell>
  )
}

export default App