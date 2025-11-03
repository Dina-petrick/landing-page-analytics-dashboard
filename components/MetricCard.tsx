'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  icon?: LucideIcon
  trend?: 'up' | 'down' | 'neutral'
  description?: string
}

export default function MetricCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend,
  description 
}: MetricCardProps) {
  const trendColor = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-slate-600'
  }[trend || 'neutral']

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-slate-600 mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
            {change !== undefined && (
              <span className={`text-sm font-semibold ${trendColor}`}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : ''} {Math.abs(change)}%
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-slate-500 mt-2">{description}</p>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
        )}
      </div>
    </motion.div>
  )
}

