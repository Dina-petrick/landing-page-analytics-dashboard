export interface TimeRange {
  startDate: string;
  endDate: string;
  days: number;
}

export interface TrafficMetrics {
  totalEvents: number;
  uniqueUsers: number;
  totalSessions: number;
  avgSessionsPerUser: number;
  newUsers: number;
  returningUsers: number;
}

export interface EngagementMetrics {
  avgTimeOnPage: number;
  avgActiveTime: number;
  avgScrollDepth: number;
  bounceRate: number;
  pagesPerSession: number;
}

export interface ConversionMetrics {
  totalConversions: number;
  conversionRate: number;
  totalConversionValue: number;
  avgConversionValue: number;
  valuePerUser: number;
}

export interface FrustrationMetrics {
  totalRageClicks: number;
  totalDeadClicks: number;
  totalErrorClicks: number;
  exitIntentCount: number;
  frustrationScore: number;
}

export interface Overview {
  traffic: TrafficMetrics;
  engagement: EngagementMetrics;
  conversions: ConversionMetrics;
  frustration: FrustrationMetrics;
}

export interface CWVDistribution {
  good: number;
  needsImprovement: number;
  poor: number;
}

export interface CoreWebVital {
  value: number;
  grade: 'GOOD' | 'NEEDS_IMPROVEMENT' | 'POOR';
  distribution: CWVDistribution;
}

export interface CoreWebVitals {
  lcp: CoreWebVital;
  cls: CoreWebVital;
  inp: CoreWebVital;
}

export interface NavigationMetrics {
  avgPageLoad: number;
  avgTtfb: number;
  grade: string;
}

export interface Performance {
  coreWebVitals: CoreWebVitals;
  navigation: NavigationMetrics;
}

export interface UserBehavior {
  frustrationSignals: FrustrationMetrics;
  engagementScore: number;
  interactionQuality: number;
}

export interface ClickHotspot {
  x: number;
  y: number;
  intensity: number;
  clickCount: number;
  elements: Array<{ element: string; count: number }>;
}

export interface DeadZone {
  x: number;
  y: number;
  potentialScore: number;
}

export interface ClickDensity {
  x: number;
  y: number;
  density: number;
  clickCount: number;
}

export interface ClicksData {
  hotspots: ClickHotspot[];
  dead_zones: DeadZone[];
  click_density: ClickDensity[];
  totalClickAreas: number;
}

export interface MovementPoint {
  x: number;
  y: number;
  t: number;
}

export interface CommonRoute {
  start: { x: number; y: number };
  end: { x: number; y: number };
  usageCount: number;
  strength: number;
}

export interface MovementDensity {
  x: number;
  y: number;
  density: number;
  moveCount: number;
}

export interface MovementData {
  paths: MovementPoint[][];
  common_routes: CommonRoute[];
  movement_density: MovementDensity[];
  totalPaths: number;
}

export interface ScrollDepthDistribution {
  scrollRange: string;
  userCount: number;
  percentage: number;
}

export interface ScrollBreakpoint {
  scrollY: number;
  avgPauseDuration: number;
  occurrenceCount: number;
}

export interface ScrollData {
  scroll_depth_distribution: ScrollDepthDistribution[];
  common_breakpoints: ScrollBreakpoint[];
  scroll_velocity: number;
  maxScrollDepth: number;
}

export interface AttentionZone {
  x: number;
  y: number;
  attentionScore: number;
  type: string;
  elements: Array<{ element: string; count: number }>;
}

export interface MostClickedElement {
  element: string;
  clickCount: number;
  percentage: number;
}

export interface HeatmapAnalytics {
  clicks: ClicksData;
  movement: MovementData;
  scroll: ScrollData;
  attention_zones: AttentionZone[];
  total_clicks: number;
  total_movements: number;
  most_clicked_element: MostClickedElement;
}

export interface EventTypeBreakdown {
  EventType: string;
  count: number;
  uniqueUsers: number;
}

export interface ChannelBreakdown {
  SourceChannel: string;
  count: number;
  uniqueUsers: number;
  conversions: number;
}

export interface DeviceBreakdown {
  DeviceType: string;
  count: number;
  avgTimeOnPage: number;
  avgScrollDepth: number;
}

export interface CountryBreakdown {
  CountryCode: string;
  count: number;
  uniqueUsers: number;
}

export interface Breakdowns {
  byEventType: EventTypeBreakdown[];
  byChannel: ChannelBreakdown[];
  byDevice: DeviceBreakdown[];
  byCountry: CountryBreakdown[];
}

export interface RecentEvent {
  EventId: string;
  Timestamp: string;
  EventType: string;
  UserId: string;
  PageId: string;
  TimeOnPageSec: number;
  MaxScrollPercent: number;
  SourceChannel?: string;
  ConversionValue?: number;
}

export interface RecentActivity {
  events: RecentEvent[];
  activeUsersLastHour: number;
  conversionsToday: number;
}

export interface Insight {
  type: string;
  severity: 'info' | 'success' | 'warning' | 'error';
  title: string;
  description: string;
  impact: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface AnalyticsResponse {
  status: boolean;
  message: string;
  data: {
    timeRange: TimeRange;
    overview: Overview;
    heatmapAnalytics: HeatmapAnalytics;
    performance: Performance;
    breakdowns: Breakdowns;
    recentActivity: RecentActivity;
    insights: Insight[];
  };
}
