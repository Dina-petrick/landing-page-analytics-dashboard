'use client'

import { Gauge, Zap, Timer, Activity, CheckCircle2, AlertTriangle } from 'lucide-react'
import MetricCard from '../MetricCard'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell } from 'recharts'

interface PerformanceProps {
  data: AnalyticsResponse
}

export default function Performance({ data }: PerformanceProps) {
  const { performance } = data.data
  const { coreWebVitals, navigation } = performance

  const getScoreColor = (grade: string) => {
    switch (grade) {
      case 'GOOD': return 'text-green-600'
      case 'NEEDS_IMPROVEMENT': return 'text-yellow-600'
      case 'POOR': return 'text-red-600'
      default: return 'text-slate-600'
    }
  }

  const getScoreBg = (grade: string) => {
    switch (grade) {
      case 'GOOD': return 'bg-green-50 border-green-200'
      case 'NEEDS_IMPROVEMENT': return 'bg-yellow-50 border-yellow-200'
      case 'POOR': return 'bg-red-50 border-red-200'
      default: return 'bg-slate-50 border-slate-200'
    }
  }

  // Prepare CWV distribution data
  const lcpDistribution = [
    { name: 'Good', value: coreWebVitals.lcp.distribution.good, color: '#10b981' },
    { name: 'Needs Improvement', value: coreWebVitals.lcp.distribution.needsImprovement, color: '#f59e0b' },
    { name: 'Poor', value: coreWebVitals.lcp.distribution.poor, color: '#ef4444' },
  ]

  const clsDistribution = [
    { name: 'Good', value: coreWebVitals.cls.distribution.good, color: '#10b981' },
    { name: 'Needs Improvement', value: coreWebVitals.cls.distribution.needsImprovement, color: '#f59e0b' },
    { name: 'Poor', value: coreWebVitals.cls.distribution.poor, color: '#ef4444' },
  ]

  const inpDistribution = [
    { name: 'Good', value: coreWebVitals.inp.distribution.good, color: '#10b981' },
    { name: 'Needs Improvement', value: coreWebVitals.inp.distribution.needsImprovement, color: '#f59e0b' },
    { name: 'Poor', value: coreWebVitals.inp.distribution.poor, color: '#ef4444' },
  ]

  // Radar chart data
  const radarData = [
    { 
      metric: 'LCP', 
      value: Math.min(100, (2.5 / coreWebVitals.lcp.value) * 100),
      target: 100
    },
    { 
      metric: 'CLS', 
      value: Math.min(100, (0.1 / coreWebVitals.cls.value) * 100),
      target: 100
    },
    { 
      metric: 'INP', 
      value: Math.min(100, (200 / (coreWebVitals.inp.value * 1000)) * 100),
      target: 100
    },
    { 
      metric: 'TTFB', 
      value: Math.min(100, (200 / (navigation.avgTtfb * 1000)) * 100),
      target: 100
    },
    { 
      metric: 'Page Load', 
      value: Math.min(100, (2.5 / navigation.avgPageLoad) * 100),
      target: 100
    },
  ]

  // CWV comparison data
  const cwvComparison = [
    {
      metric: 'LCP',
      value: coreWebVitals.lcp.value,
      grade: coreWebVitals.lcp.grade,
      good: coreWebVitals.lcp.distribution.good,
    },
    {
      metric: 'CLS',
      value: coreWebVitals.cls.value,
      grade: coreWebVitals.cls.grade,
      good: coreWebVitals.cls.distribution.good,
    },
    {
      metric: 'INP',
      value: coreWebVitals.inp.value * 1000, // Convert to ms
      grade: coreWebVitals.inp.grade,
      good: coreWebVitals.inp.distribution.good,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Core Web Vitals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`glass rounded-2xl p-6 border-2 ${getScoreBg(coreWebVitals.lcp.grade)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm text-slate-600 mb-1">LCP</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-slate-900">{coreWebVitals.lcp.value.toFixed(2)}s</h3>
                <span className={`text-sm font-semibold ${getScoreColor(coreWebVitals.lcp.grade)}`}>
                  {coreWebVitals.lcp.grade}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {coreWebVitals.lcp.distribution.good.toFixed(1)}% good
              </p>
            </div>
            <Timer className="w-6 h-6 text-slate-400" />
          </div>
        </div>

        <div className={`glass rounded-2xl p-6 border-2 ${getScoreBg(coreWebVitals.cls.grade)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm text-slate-600 mb-1">CLS</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-slate-900">{coreWebVitals.cls.value.toFixed(3)}</h3>
                <span className={`text-sm font-semibold ${getScoreColor(coreWebVitals.cls.grade)}`}>
                  {coreWebVitals.cls.grade}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {coreWebVitals.cls.distribution.good.toFixed(1)}% good
              </p>
            </div>
            <Activity className="w-6 h-6 text-slate-400" />
          </div>
        </div>

        <div className={`glass rounded-2xl p-6 border-2 ${getScoreBg(coreWebVitals.inp.grade)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm text-slate-600 mb-1">INP</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-slate-900">{(coreWebVitals.inp.value * 1000).toFixed(0)}ms</h3>
                <span className={`text-sm font-semibold ${getScoreColor(coreWebVitals.inp.grade)}`}>
                  {coreWebVitals.inp.grade}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {coreWebVitals.inp.distribution.good.toFixed(1)}% good
              </p>
            </div>
            <Zap className="w-6 h-6 text-slate-400" />
          </div>
        </div>

        <MetricCard
          title="Navigation Grade"
          value={navigation.grade}
          description={`Page Load: ${navigation.avgPageLoad.toFixed(2)}s`}
          icon={Gauge}
        />
      </div>

      {/* Performance Score Radar */}
      <ChartCard title="Performance Score Overview" description="Multi-dimensional performance metrics">
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="metric" stroke="#64748b" fontSize={12} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#64748b" />
            <Radar 
              name="Score" 
              dataKey="value" 
              stroke="#3b82f6" 
              fill="#3b82f6" 
              fillOpacity={0.6}
              strokeWidth={2}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* CWV Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="LCP Distribution" description="Largest Contentful Paint">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={lcpDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {lcpDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="CLS Distribution" description="Cumulative Layout Shift">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={clsDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {clsDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="INP Distribution" description="Interaction to Next Paint">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={inpDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {inpDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Navigation Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MetricCard
          title="Average Page Load Time"
          value={`${navigation.avgPageLoad.toFixed(2)}s`}
          description={`Grade: ${navigation.grade}`}
          icon={Timer}
        />
        <MetricCard
          title="Time to First Byte"
          value={`${(navigation.avgTtfb * 1000).toFixed(0)}ms`}
          description="Server response time"
          icon={Zap}
        />
      </div>

      {/* CWV Comparison */}
      <ChartCard title="Core Web Vitals Comparison" description="Current values vs thresholds">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cwvComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="metric" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]}>
              {cwvComparison.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.grade === 'GOOD' ? '#10b981' : entry.grade === 'NEEDS_IMPROVEMENT' ? '#f59e0b' : '#ef4444'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
