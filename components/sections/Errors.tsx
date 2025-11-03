'use client'

import { AlertTriangle, Info } from 'lucide-react'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'

interface ErrorsProps {
  data: AnalyticsResponse
}

export default function Errors({ data }: ErrorsProps) {
  const { overview, insights } = data.data

  const errorInsights = insights.filter(i => i.type === 'error' || i.severity === 'error')
  const warningInsights = insights.filter(i => i.severity === 'warning')

  return (
    <div className="space-y-6">
      {/* Info Message */}
      <div className="glass rounded-2xl p-6 border-2 border-blue-200 bg-blue-50">
        <div className="flex items-start gap-4">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Error Tracking</h3>
            <p className="text-sm text-blue-800">
              Detailed error tracking requires individual event data. This view shows error-related 
              signals and insights from your aggregated analytics data.
            </p>
          </div>
        </div>
      </div>

      {/* Error Signals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass rounded-xl p-6 border-2 border-red-200 bg-red-50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600">Error Clicks</p>
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">
            {overview.frustration.totalErrorClicks}
          </p>
          <p className="text-xs text-slate-500 mt-2">Clicks before errors</p>
        </div>

        <div className="glass rounded-xl p-6 border-2 border-orange-200 bg-orange-50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600">Dead Clicks</p>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">
            {overview.frustration.totalDeadClicks}
          </p>
          <p className="text-xs text-slate-500 mt-2">Non-responsive clicks</p>
        </div>

        <div className="glass rounded-xl p-6 border-2 border-yellow-200 bg-yellow-50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600">Rage Clicks</p>
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-yellow-600">
            {overview.frustration.totalRageClicks}
          </p>
          <p className="text-xs text-slate-500 mt-2">Rapid repeated clicks</p>
        </div>
      </div>

      {/* Insights */}
      {errorInsights.length > 0 && (
        <ChartCard title="Error Insights" description="Issues detected in analytics">
          <div className="space-y-3">
            {errorInsights.map((insight, idx) => (
              <div key={idx} className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-red-900">{insight.title}</h4>
                  <span className="text-xs font-bold text-red-700 bg-red-200 px-2 py-1 rounded">
                    {insight.impact}
                  </span>
                </div>
                <p className="text-sm text-red-800">{insight.description}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      )}

      {/* Warnings */}
      {warningInsights.length > 0 && (
        <ChartCard title="Warning Insights" description="Potential issues to monitor">
          <div className="space-y-3">
            {warningInsights.map((insight, idx) => (
              <div key={idx} className="p-4 bg-orange-50 border-2 border-orange-200 rounded-xl">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-orange-900">{insight.title}</h4>
                  <span className="text-xs font-bold text-orange-700 bg-orange-200 px-2 py-1 rounded">
                    {insight.impact}
                  </span>
                </div>
                <p className="text-sm text-orange-800">{insight.description}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      )}

      {/* No Detailed Errors Message */}
      {errorInsights.length === 0 && warningInsights.length === 0 && (
        <ChartCard title="Error Status" description="Current error metrics">
          <div className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <p className="text-slate-600 text-lg font-medium mb-2">No Critical Errors Detected</p>
            <p className="text-slate-500 text-sm">
              Your error signals are within normal ranges. Continue monitoring for optimal performance.
            </p>
          </div>
        </ChartCard>
      )}
    </div>
  )
}
