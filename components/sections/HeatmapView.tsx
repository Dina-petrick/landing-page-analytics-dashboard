'use client'

import { useState } from 'react'
import { MousePointerClick, AlertTriangle, Info, Maximize2 } from 'lucide-react'
import ChartCard from '../ChartCard'
import { AnalyticsResponse } from '@/types/analytics'
import { motion } from 'framer-motion'

interface HeatmapViewProps {
  data: AnalyticsResponse
}

export default function HeatmapView({ data }: HeatmapViewProps) {
  const { heatmapAnalytics, overview } = data.data
  const [selectedHotspot, setSelectedHotspot] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'clicks' | 'movement' | 'scroll'>('clicks')

  // Get viewport dimensions (default to common desktop size)
  const viewportWidth = 1366
  const viewportHeight = 768

  // Calculate percentage positions for responsive scaling
  const scaleX = (x: number) => (x / viewportWidth) * 100
  const scaleY = (y: number) => (y / viewportHeight) * 100

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 80) return 'rgba(239, 68, 68, 0.8)' // red - high
    if (intensity >= 60) return 'rgba(245, 158, 11, 0.7)' // orange - medium-high
    if (intensity >= 40) return 'rgba(251, 191, 36, 0.6)' // yellow - medium
    return 'rgba(59, 130, 246, 0.5)' // blue - low
  }

  const getIntensitySize = (intensity: number, clickCount: number) => {
    const baseSize = 8
    const intensityMultiplier = intensity / 100
    const clickMultiplier = Math.min(clickCount / 20, 2)
    return baseSize + (intensityMultiplier * 12) + (clickMultiplier * 6)
  }

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="glass rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Heatmap View</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('clicks')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'clicks'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-white/50 text-slate-700 hover:bg-white'
              }`}
            >
              Clicks
            </button>
            <button
              onClick={() => setViewMode('movement')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'movement'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-white/50 text-slate-700 hover:bg-white'
              }`}
            >
              Movement
            </button>
            <button
              onClick={() => setViewMode('scroll')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'scroll'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-white/50 text-slate-700 hover:bg-white'
              }`}
            >
              Scroll
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <p className="text-xs text-slate-600 mb-1">Total Clicks</p>
            <p className="text-xl font-bold text-blue-600">{heatmapAnalytics.total_clicks}</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-xl">
            <p className="text-xs text-slate-600 mb-1">Total Movements</p>
            <p className="text-xl font-bold text-purple-600">{heatmapAnalytics.total_movements}</p>
          </div>
          <div className="p-3 bg-green-50 rounded-xl">
            <p className="text-xs text-slate-600 mb-1">Hotspots</p>
            <p className="text-xl font-bold text-green-600">{heatmapAnalytics.clicks.hotspots.length}</p>
          </div>
          <div className="p-3 bg-orange-50 rounded-xl">
            <p className="text-xs text-slate-600 mb-1">Click Areas</p>
            <p className="text-xl font-bold text-orange-600">{heatmapAnalytics.clicks.totalClickAreas}</p>
          </div>
        </div>
      </div>

      {/* Heatmap Visualization */}
      <ChartCard title="Click Heatmap" description="User interaction hotspots">
        <div className="relative w-full" style={{ aspectRatio: `${viewportWidth} / ${viewportHeight}` }}>
          {/* Background - Black screen since no website preview */}
          <div className="absolute inset-0 bg-slate-900 rounded-xl overflow-hidden">
            {/* Grid pattern for reference */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
            />
            
            {/* Click Hotspots */}
            {viewMode === 'clicks' && heatmapAnalytics.clicks.hotspots.map((hotspot, idx) => {
              const size = getIntensitySize(hotspot.intensity, hotspot.clickCount)
              const color = getIntensityColor(hotspot.intensity)
              
              return (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="absolute cursor-pointer group"
                  style={{
                    left: `${scaleX(hotspot.x)}%`,
                    top: `${scaleY(hotspot.y)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={() => setSelectedHotspot(selectedHotspot === idx ? null : idx)}
                >
                  {/* Outer glow */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: `${size * 2}px`,
                      height: `${size * 2}px`,
                      backgroundColor: color,
                      opacity: 0.3,
                      transform: 'translate(-50%, -50%)',
                      filter: 'blur(8px)',
                    }}
                  />
                  
                  {/* Main dot */}
                  <div
                    className="absolute rounded-full border-2 border-white shadow-lg"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      backgroundColor: color,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    {/* Pulse animation */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{
                        borderColor: color,
                      }}
                    />
                  </div>

                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    <div className="bg-slate-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-xl border border-slate-700">
                      <div className="font-semibold mb-1">{hotspot.clickCount} clicks</div>
                      <div className="text-slate-300">Intensity: {hotspot.intensity}%</div>
                      <div className="text-slate-400 text-[10px] mt-1">
                        ({hotspot.x}, {hotspot.y})
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}

            {/* Click Density Areas */}
            {viewMode === 'clicks' && heatmapAnalytics.clicks.click_density.map((density, idx) => {
              const size = Math.max(30, density.density / 100 * 60)
              const opacity = Math.min(0.4, density.density / 100 * 0.4)
              
              return (
                <div
                  key={`density-${idx}`}
                  className="absolute rounded-full opacity-30 pointer-events-none"
                  style={{
                    left: `${scaleX(density.x)}%`,
                    top: `${scaleY(density.y)}%`,
                    width: `${scaleX(density.x + size) - scaleX(density.x)}%`,
                    height: `${scaleY(density.y + size) - scaleY(density.y)}%`,
                    background: `radial-gradient(circle, rgba(59, 130, 246, ${opacity}) 0%, transparent 70%)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              )
            })}

            {/* Movement Paths */}
            {viewMode === 'movement' && heatmapAnalytics.movement.paths.map((path, pathIdx) => (
              <svg
                key={pathIdx}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ opacity: 0.3 }}
              >
                {path.length > 1 && path.map((point, pointIdx) => {
                  if (pointIdx === 0) return null
                  const prevPoint = path[pointIdx - 1]
                  return (
                    <line
                      key={pointIdx}
                      x1={`${scaleX(prevPoint.x)}%`}
                      y1={`${scaleY(prevPoint.y)}%`}
                      x2={`${scaleX(point.x)}%`}
                      y2={`${scaleY(point.y)}%`}
                      stroke="rgba(59, 130, 246, 0.5)"
                      strokeWidth="2"
                    />
                  )
                })}
              </svg>
            ))}

            {/* Movement Density */}
            {viewMode === 'movement' && heatmapAnalytics.movement.movement_density.map((density, idx) => (
              <div
                key={`move-density-${idx}`}
                className="absolute rounded-full opacity-20 pointer-events-none"
                style={{
                  left: `${scaleX(density.x)}%`,
                  top: `${scaleY(density.y)}%`,
                  width: '4%',
                  height: '4%',
                  background: 'rgba(139, 92, 246, 0.6)',
                  transform: 'translate(-50%, -50%)',
                  boxShadow: '0 0 20px rgba(139, 92, 246, 0.8)',
                }}
              />
            ))}

            {/* Dead Zones */}
            {viewMode === 'clicks' && heatmapAnalytics.clicks.dead_zones.map((zone, idx) => (
              <div
                key={`dead-${idx}`}
                className="absolute rounded-full border-2 border-dashed border-red-500/50 opacity-50 pointer-events-none"
                style={{
                  left: `${scaleX(zone.x)}%`,
                  top: `${scaleY(zone.y)}%`,
                  width: '3%',
                  height: '3%',
                  transform: 'translate(-50%, -50%)',
                }}
                title={`Dead Zone - Potential: ${zone.potentialScore}%`}
              />
            ))}

            {/* Info overlay */}
            <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-3 py-2 rounded-lg backdrop-blur-sm">
              <div>Viewport: {viewportWidth} × {viewportHeight}px</div>
              <div className="text-slate-400 mt-1">
                {viewMode === 'clicks' && `${heatmapAnalytics.clicks.hotspots.length} hotspots`}
                {viewMode === 'movement' && `${heatmapAnalytics.movement.totalPaths} paths`}
                {viewMode === 'scroll' && `Max scroll: ${heatmapAnalytics.scroll.maxScrollDepth}px`}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Hotspot Details */}
        {selectedHotspot !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-slate-900 rounded-xl border border-slate-700"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-semibold">Hotspot Details</h4>
              <button
                onClick={() => setSelectedHotspot(null)}
                className="text-slate-400 hover:text-white"
              >
                ×
              </button>
            </div>
            {(() => {
              const hotspot = heatmapAnalytics.clicks.hotspots[selectedHotspot]
              return (
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-500">Position:</span>{' '}
                      <span className="text-white">({hotspot.x}, {hotspot.y})</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Click Count:</span>{' '}
                      <span className="text-white">{hotspot.clickCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Intensity:</span>{' '}
                      <span className="text-white">{hotspot.intensity}%</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="text-slate-500">Elements:</span>
                    <div className="mt-2 space-y-1">
                      {hotspot.elements.map((el, idx) => (
                        <div key={idx} className="text-xs bg-slate-800 px-2 py-1 rounded">
                          <span className="text-purple-400">{el.element}</span>
                          <span className="text-slate-500 ml-2">({el.count} clicks)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        )}
      </ChartCard>

      {/* Scroll Analysis */}
      {viewMode === 'scroll' && (
        <ChartCard title="Scroll Depth Analysis" description="User scrolling patterns">
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-2">Scroll Depth Distribution</p>
              <div className="space-y-2">
                {heatmapAnalytics.scroll.scroll_depth_distribution.map((dist, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">{dist.scrollRange}px</span>
                    <div className="flex-1 mx-4 bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                        style={{ width: `${dist.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-slate-600 w-20 text-right">
                      {dist.userCount} users ({dist.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-600 mb-1">Average Scroll Velocity</p>
                <p className="text-2xl font-bold text-slate-900">
                  {heatmapAnalytics.scroll.scroll_velocity.toFixed(1)} px/s
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-600 mb-1">Max Scroll Depth</p>
                <p className="text-2xl font-bold text-slate-900">
                  {heatmapAnalytics.scroll.maxScrollDepth.toFixed(0)} px
                </p>
              </div>
            </div>
          </div>
        </ChartCard>
      )}

      {/* Most Clicked Element */}
      <ChartCard title="Most Clicked Element" description="Top performing interactive element">
        <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 mb-2">Element Selector</p>
              <p className="text-lg font-mono text-green-900 mb-4 break-all">
                {heatmapAnalytics.most_clicked_element.element}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Click Count</p>
                  <p className="text-2xl font-bold text-green-600">
                    {heatmapAnalytics.most_clicked_element.clickCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Percentage</p>
                  <p className="text-2xl font-bold text-green-600">
                    {heatmapAnalytics.most_clicked_element.percentage}%
                  </p>
                </div>
              </div>
            </div>
            <MousePointerClick className="w-12 h-12 text-green-600 opacity-50" />
          </div>
        </div>
      </ChartCard>

      {/* Frustration Signals Summary */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="glass rounded-xl p-4 border-2 border-orange-200 bg-orange-50">
          <p className="text-xs text-slate-600 mb-1">Rage Clicks</p>
          <p className="text-2xl font-bold text-orange-600">{overview.frustration.totalRageClicks}</p>
        </div>
        <div className="glass rounded-xl p-4 border-2 border-red-200 bg-red-50">
          <p className="text-xs text-slate-600 mb-1">Dead Clicks</p>
          <p className="text-2xl font-bold text-red-600">{overview.frustration.totalDeadClicks}</p>
        </div>
        <div className="glass rounded-xl p-4 border-2 border-red-300 bg-red-100">
          <p className="text-xs text-slate-600 mb-1">Error Clicks</p>
          <p className="text-2xl font-bold text-red-700">{overview.frustration.totalErrorClicks}</p>
        </div>
        <div className="glass rounded-xl p-4 border-2 border-purple-200 bg-purple-50">
          <p className="text-xs text-slate-600 mb-1">Exit Intent</p>
          <p className="text-2xl font-bold text-purple-600">{overview.frustration.exitIntentCount}</p>
        </div>
        <div className="glass rounded-xl p-4 border-2 border-yellow-200 bg-yellow-50">
          <p className="text-xs text-slate-600 mb-1">Frustration Score</p>
          <p className="text-2xl font-bold text-yellow-600">{overview.frustration.frustrationScore}</p>
        </div>
      </div>
    </div>
  )
}
