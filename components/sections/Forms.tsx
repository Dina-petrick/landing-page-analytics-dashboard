'use client'

import { FileText, Info } from 'lucide-react'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'

interface FormsProps {
  data: AnalyticsResponse
}

export default function Forms({ data }: FormsProps) {
  const { breakdowns, overview } = data.data

  const formSubmits = breakdowns.byEventType.find(e => e.EventType === 'form_submit')

  return (
    <div className="space-y-6">
      {/* Info Message */}
      <div className="glass rounded-2xl p-6 border-2 border-blue-200 bg-blue-50">
        <div className="flex items-start gap-4">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Form Analytics</h3>
            <p className="text-sm text-blue-800">
              Detailed form analytics require individual event data with form field tracking. 
              This view shows aggregated form submission metrics from your analytics data.
            </p>
          </div>
        </div>
      </div>

      {/* Form Submission Stats */}
      {formSubmits ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass rounded-xl p-6 border-2 border-blue-200 bg-blue-50">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-slate-600">Total Form Submissions</p>
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-blue-600">
                {formSubmits.count}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {formSubmits.percentage.toFixed(1)}% of all events
              </p>
            </div>

            <div className="glass rounded-xl p-6 border-2 border-green-200 bg-green-50">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-slate-600">Unique Users</p>
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-green-600">
                {formSubmits.uniqueUsers}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Users who submitted forms
              </p>
            </div>

            <div className="glass rounded-xl p-6 border-2 border-purple-200 bg-purple-50">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-slate-600">Conversion Rate</p>
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-purple-600">
                {overview.conversions.conversionRate.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Overall conversion rate
              </p>
            </div>
          </div>

          {/* Conversion Metrics */}
          <ChartCard title="Conversion Metrics" description="Form and conversion performance">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <p className="text-xs text-slate-600 mb-1">Total Conversions</p>
                <p className="text-2xl font-bold text-blue-600">
                  {overview.conversions.totalConversions}
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <p className="text-xs text-slate-600 mb-1">Conversion Rate</p>
                <p className="text-2xl font-bold text-green-600">
                  {overview.conversions.conversionRate.toFixed(1)}%
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                <p className="text-xs text-slate-600 mb-1">Avg Value</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${overview.conversions.avgConversionValue.toFixed(0)}
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-200">
                <p className="text-xs text-slate-600 mb-1">Total Value</p>
                <p className="text-2xl font-bold text-orange-600">
                  ${overview.conversions.totalConversionValue.toLocaleString()}
                </p>
              </div>
            </div>
          </ChartCard>
        </>
      ) : (
        <ChartCard title="Form Submissions" description="No form submission data available">
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 text-lg font-medium mb-2">No Form Data Available</p>
            <p className="text-slate-500 text-sm">
              Form submission tracking requires form_submit events in your analytics data.
            </p>
          </div>
        </ChartCard>
      )}
    </div>
  )
}
