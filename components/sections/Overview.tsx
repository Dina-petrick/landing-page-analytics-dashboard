'use client'

import { Users, MousePointerClick, Clock, TrendingUp, DollarSign, Eye, Target } from 'lucide-react'
import MetricCard from '../MetricCard'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

interface OverviewProps {
  data: AnalyticsResponse
}

export default function Overview({ data }: OverviewProps) {
  const { overview, breakdowns, recentActivity, insights } = data.data

  // Prepare channel data for charts
  const channelData = breakdowns.byChannel.map(ch => ({
    name: ch.SourceChannel.replace('_', ' ').toUpperCase(),
    value: ch.count,
    conversions: ch.conversions || 0,
    conversionRate: ch.conversions && ch.count ? (ch.conversions / ch.count) * 100 : 0,
  }))

  // Prepare device data for pie chart
  const deviceData = breakdowns.byDevice.map(d => ({
    name: d.DeviceType.charAt(0).toUpperCase() + d.DeviceType.slice(1),
    value: d.count,
    percentage: (d.count / breakdowns.byDevice.reduce((sum, dev) => sum + dev.count, 0)) * 100,
  }))

  // Prepare country data
  const countryData = breakdowns.byCountry.map(c => ({
    name: c.CountryCode,
    value: c.count,
    users: c.uniqueUsers,
  }))

  // Prepare event type data
  const eventTypeData = breakdowns.byEventType.map(e => ({
    name: e.EventType.replace('_', ' ').toUpperCase(),
    count: e.count,
    users: e.uniqueUsers,
    percentage: (e.count / breakdowns.byEventType.reduce((sum, ev) => sum + ev.count, 0)) * 100,
  }))

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="space-y-6">
      {/* Traffic Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Sessions"
          value={overview.traffic.totalSessions.toLocaleString()}
          change={12}
          trend="up"
          icon={Users}
          description={`${overview.traffic.uniqueUsers} unique users`}
        />
        <MetricCard
          title="Total Events"
          value={overview.traffic.totalEvents.toLocaleString()}
          change={8}
          trend="up"
          icon={MousePointerClick}
          description="All interactions"
        />
        <MetricCard
          title="Bounce Rate"
          value={`${overview.engagement.bounceRate}%`}
          change={-5}
          trend="down"
          icon={TrendingUp}
          description="Lower is better"
        />
        <MetricCard
          title="Conversion Rate"
          value={`${overview.conversions.conversionRate}%`}
          change={24}
          trend="up"
          icon={Target}
          description={`${overview.conversions.totalConversions} conversions`}
        />
      </div>

      {/* Engagement & Conversion Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <MetricCard
          title="Avg Time on Page"
          value={`${Math.floor(overview.engagement.avgTimeOnPage / 60)}:${String(Math.floor(overview.engagement.avgTimeOnPage % 60)).padStart(2, '0')}`}
          description="User engagement"
          icon={Clock}
        />
        <MetricCard
          title="Avg Scroll Depth"
          value={`${overview.engagement.avgScrollDepth}%`}
          description="Content consumption"
          icon={Eye}
        />
        <MetricCard
          title="Avg Active Time"
          value={`${Math.floor(overview.engagement.avgActiveTime / 60)}:${String(Math.floor(overview.engagement.avgActiveTime % 60)).padStart(2, '0')}`}
          description="Active engagement"
          icon={Clock}
        />
        <MetricCard
          title="Total Revenue"
          value={`$${overview.conversions.totalConversionValue.toLocaleString()}`}
          description={`$${overview.conversions.avgConversionValue} per conversion`}
          icon={DollarSign}
        />
        <MetricCard
          title="Value per User"
          value={`$${overview.conversions.valuePerUser.toFixed(2)}`}
          description="Average value per user"
          icon={DollarSign}
        />
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="New Users"
          value={overview.traffic.newUsers.toLocaleString()}
          description={`${Math.round((overview.traffic.newUsers / overview.traffic.uniqueUsers) * 100)}% of total`}
          icon={Users}
        />
        <MetricCard
          title="Returning Users"
          value={overview.traffic.returningUsers.toLocaleString()}
          description={`${Math.round((overview.traffic.returningUsers / overview.traffic.uniqueUsers) * 100)}% of total`}
          icon={Users}
        />
        <MetricCard
          title="Avg Sessions per User"
          value={overview.traffic.avgSessionsPerUser.toFixed(2)}
          description="User loyalty metric"
          icon={Users}
        />
        <MetricCard
          title="Pages per Session"
          value={overview.engagement.pagesPerSession.toFixed(1)}
          description="Content depth"
          icon={Eye}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Traffic by Channel" description="Session distribution across channels">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={channelData}>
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
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Device Distribution" description="User device breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Top Countries" description="Sessions by country">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={countryData}>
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
              <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Event Type Distribution" description="Event breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={eventTypeData}>
              <defs>
                <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#ec4899" 
                fillOpacity={1} 
                fill="url(#colorEvents)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Conversion Performance by Channel */}
      <ChartCard title="Conversion Rate by Channel" description="Which channels drive the most conversions">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={channelData}>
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
            <Bar dataKey="conversionRate" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Recent Activity & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Recent Activity" description="Latest metrics">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
              <div>
                <p className="text-sm text-slate-600">Active Users (Last Hour)</p>
                <p className="text-2xl font-bold text-blue-600">{recentActivity.activeUsersLastHour}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
              <div>
                <p className="text-sm text-slate-600">Conversions Today</p>
                <p className="text-2xl font-bold text-green-600">{recentActivity.conversionsToday}</p>
              </div>
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-500 mb-2">Time Range</p>
              <p className="text-sm font-medium text-slate-900">
                {data.data.timeRange.days} days
              </p>
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Insights" description="Key findings">
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {insights.map((insight, idx) => {
              const colorMap = {
                success: 'bg-green-50 border-green-200 text-green-900',
                warning: 'bg-orange-50 border-orange-200 text-orange-900',
                error: 'bg-red-50 border-red-200 text-red-900',
                info: 'bg-blue-50 border-blue-200 text-blue-900',
              }
              
              const impactColors = {
                HIGH: 'text-red-600',
                MEDIUM: 'text-orange-600',
                LOW: 'text-blue-600',
              }

              return (
                <div key={idx} className={`p-4 rounded-xl border-2 ${colorMap[insight.severity]}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm">{insight.title}</h4>
                    <span className={`text-xs font-bold ${impactColors[insight.impact]}`}>
                      {insight.impact}
                    </span>
                  </div>
                  <p className="text-xs opacity-90">{insight.description}</p>
                </div>
              )
            })}
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
