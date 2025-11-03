'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Zap, 
  Route, 
  MousePointerClick, 
  AlertTriangle,
  FileText,
  Menu,
  X
} from 'lucide-react'

type ViewType = 'overview' | 'performance' | 'journey' | 'heatmap' | 'errors' | 'forms'

interface SidebarProps {
  activeView: ViewType
  setActiveView: (view: ViewType) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const menuItems = [
  { id: 'overview' as ViewType, label: 'Overview', icon: LayoutDashboard },
  { id: 'performance' as ViewType, label: 'Performance', icon: Zap },
  { id: 'journey' as ViewType, label: 'User Journey', icon: Route },
  { id: 'heatmap' as ViewType, label: 'Heatmap', icon: MousePointerClick },
  { id: 'forms' as ViewType, label: 'Forms', icon: FileText },
  { id: 'errors' as ViewType, label: 'Errors', icon: AlertTriangle },
]

export default function Sidebar({ activeView, setActiveView, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          x: isOpen ? 0 : -280,
          width: isOpen ? 280 : 0
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed lg:relative h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white z-50 lg:z-auto shadow-2xl"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div>
              <h1 className="text-2xl font-bold gradient-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Analytics
              </h1>
              <p className="text-xs text-slate-400 mt-1">Dashboard</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.id
              
              return (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id)
                    setIsOpen(false)
                  }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30'
                      : 'hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-300'}`} />
                  <span className={`font-medium ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {item.label}
                  </span>
                </motion.button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-slate-700">
            <div className="text-xs text-slate-400">
              <p>Real-time Analytics</p>
              <p className="mt-1">v3.0.1</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

