import { useEffect, useState } from 'react'
import { HeroPanel } from './components/HeroPanel'
import { TabList } from './components/TabList'
import { TabPanel } from './components/TabPanel'
import { tabs } from './data/tabs'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    return window.localStorage.getItem('mini-project-tab') || 'overview'
  })

  useEffect(() => {
    window.localStorage.setItem('mini-project-tab', activeTab)
  }, [activeTab])

  const currentTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0]

  return (
    <div className="app-shell">
      <HeroPanel />
      <section className="tabs-card">
        <TabList tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <TabPanel tab={currentTab} />
      </section>
    </div>
  )
}

export default App
