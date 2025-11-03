import { NextResponse } from 'next/server'
import { AnalyticsResponse } from '@/types/analytics'
import sampleData from '@/sample-data/sample.json'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const days = parseInt(searchParams.get('days') || '30', 10)
  
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)
  
  // Use sample data and update timeRange dynamically
  const data: AnalyticsResponse = {
    ...sampleData,
    data: {
      ...sampleData.data,
      timeRange: {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        days: days
      }
    } as AnalyticsResponse['data']
  }
  
  return NextResponse.json(data)
}
