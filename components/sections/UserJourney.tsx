'use client'

import { MapPin, Clock, Navigation, TrendingUp, Users } from 'lucide-react'
import MetricCard from '../MetricCard'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface UserJourneyProps {
  data: AnalyticsResponse
}

export default function UserJourney({ data }: UserJourneyProps) {
  const { breakdowns, overview } = data.data

  const channelData = breakdowns.byChannel.map(ch => ({
    name: ch.SourceChannel.replace('_', ' ').toUpperCase(),
    sessions: ch.count,
    users: ch.uniqueUsers,
    conversions: ch.conversions || 0,
    conversionRate: ch.conversions && ch.count ? (ch.conversions / ch.count) * 100 : 0,
  }))

  const deviceData = breakdowns.byDevice.map(d => ({
    name: d.DeviceType.charAt(0).toUpperCase() + d.DeviceType.slice(1),
    count: d.count,
    avgTimeOnPage: d.avgTimeOnPage,
    avgScrollDepth: d.avgScrollDepth,
    percentage: (d.count / breakdowns.byDevice.reduce((sum, dev) => sum + dev.count, 0)) * 100,
  }))

  const countryData = breakdowns.byCountry.map(c => ({
    name: c.CountryCode,
    count: c.count,
    users: c.uniqueUsers,
    percentage: (c.count / breakdowns.byCountry.reduce((sum, country) => sum + country.count, 0)) * 100,
  }))

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="space-y-6">
      {/* Journey Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Avg Time on Page"
          value={`${Math.floor(overview.engagement.avgTimeOnPage / 60)}:${String(Math.floor(overview.engagement.avgTimeOnPage % 60)).padStart(2, '0')}`}
          description="User attention"
          icon={Clock}
        />
        <MetricCard
          title="Avg Scroll Depth"
          value={`${overview.engagement.avgScrollDepth}%`}
          description="Content engagement"
          icon={Navigation}
        />
        <MetricCard
          title="Avg Sessions/User"
          value={overview.traffic.avgSessionsPerUser.toFixed(2)}
          description="User loyalty"
          icon={Users}
        />
        <MetricCard
          title="Bounce Rate"
          value={`${overview.engagement.bounceRate}%`}
          description="Session quality"
          icon={TrendingUp}
        />
      </div>

      {/* Traffic Channels */}
      <ChartCard title="Traffic by Channel" description="Session distribution and conversion performance">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
            <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}
            />
            <Bar yAxisId="left" dataKey="sessions" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Sessions" />
            <Bar yAxisId="left" dataKey="users" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Users" />
            <Bar yAxisId="right" dataKey="conversionRate" fill="#10b981" radius={[8, 8, 0, 0]} name="Conv. Rate %" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Device & Country */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Device Performance" description="Engagement by device type">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deviceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="avgTimeOnPage" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Avg Time (s)" />
              <Bar dataKey="avgScrollDepth" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Scroll Depth %" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Geographic Distribution" description="Sessions by country">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={countryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {countryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Device Breakdown Details */}
      <ChartCard title="Device Type Breakdown" description="User engagement by device">
        <div className="space-y-4">
          {deviceData.map((device, idx) => (
            <div key={idx} className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-slate-900 capitalize">
                  {device.name}
                </h4>
                <span className="text-sm text-slate-600">{device.count} sessions ({device.percentage.toFixed(1)}%)</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Avg Time on Page</p>
                  <p className="text-lg font-bold text-blue-600">{device.avgTimeOnPage.toFixed(1)}s</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Avg Scroll Depth</p>
                  <p className="text-lg font-bold text-indigo-600">{device.avgScrollDepth.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Top Countries Details */}
      <ChartCard title="Top Countries" description="Detailed country statistics">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {countryData.map((country, idx) => (
            <div key={idx} className="p-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-slate-900">
                  {country.name}
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-1">Sessions: {country.count}</p>
              <p className="text-xs text-slate-600 mb-1">Users: {country.users}</p>
              <p className="text-xs text-slate-500">{country.percentage.toFixed(1)}%</p>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  )
}
