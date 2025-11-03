'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from './Sidebar'
import Header from './Header'
import Overview from './sections/Overview'
import Performance from './sections/Performance'
import UserJourney from './sections/UserJourney'
import HeatmapView from './sections/HeatmapView'
import Errors from './sections/Errors'
import Forms from './sections/Forms'
import { AnalyticsResponse } from '@/types/analytics'

type ViewType = 'overview' | 'performance' | 'journey' | 'heatmap' | 'errors' | 'forms'

interface DashboardProps {
  data: AnalyticsResponse
}

export default function Dashboard({ data }: DashboardProps) {
  const [activeView, setActiveView] = useState<ViewType>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const views = {
    overview: <Overview data={data} />,
    performance: <Performance data={data} />,
    journey: <UserJourney data={data} />,
    heatmap: <HeatmapView data={data} />,
    errors: <Errors data={data} />,
    forms: <Forms data={data} />,
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {views[activeView]}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

