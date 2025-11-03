# Landing Page Analytics Dashboard

A beautiful, advanced analytics dashboard built with Next.js, TypeScript, and Tailwind CSS. This dashboard provides comprehensive insights into user behavior, performance metrics, and website interactions.

## Features

### 📊 **Advanced Analytics Sections**

- **Overview**: High-level metrics including sessions, users, clicks, and engagement
- **Performance**: Core Web Vitals, navigation timing, and performance scores
- **User Journey**: Traffic sources, referral analysis, and geographic distribution
- **Heatmap**: Interactive click heatmaps, scroll behavior, and user interaction patterns
- **Forms**: Form completion rates, abandonment analysis, and field-level insights
- **Errors**: JavaScript errors, network failures, and CSP violations tracking

### 🎨 **Elegant UI/UX**

- Smooth animations and transitions using Framer Motion
- Glassmorphism design with backdrop blur effects
- Responsive layout that works on all devices
- Interactive charts powered by Recharts
- Beautiful color gradients and modern design patterns

### 📈 **Data Visualizations**

- Area charts for time-series data
- Bar charts for categorical comparisons
- Line charts for trends
- Pie charts for distributions
- Scatter plots for heatmaps
- Radar charts for multi-dimensional metrics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd landing-page-analytics-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
landing-page-analytics-dashboard/
├── app/
│   ├── api/
│   │   └── analytics/
│   │       └── route.ts          # API endpoint for sample data
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── sections/
│   │   ├── Overview.tsx         # Overview dashboard
│   │   ├── Performance.tsx       # Performance metrics
│   │   ├── UserJourney.tsx      # User journey analysis
│   │   ├── HeatmapView.tsx      # Click heatmaps
│   │   ├── Errors.tsx           # Error tracking
│   │   └── Forms.tsx            # Form analytics
│   ├── Dashboard.tsx             # Main dashboard container
│   ├── Sidebar.tsx               # Navigation sidebar
│   ├── Header.tsx                # Top header
│   ├── MetricCard.tsx           # Metric display card
│   └── ChartCard.tsx            # Chart container
├── types/
│   └── analytics.ts             # TypeScript type definitions
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Data Structure

The dashboard expects analytics data in the following aggregated format (see `types/analytics.ts` for full schema):

```typescript
{
  status: boolean,
  message: string,
  data: {
    timeRange: { startDate, endDate, days },
    overview: {
      traffic: { totalEvents, uniqueUsers, totalSessions, ... },
      engagement: { avgTimeOnPage, avgScrollDepth, bounceRate, ... },
      conversions: { totalConversions, conversionRate, ... }
    },
    performance: {
      coreWebVitals: { lcp, cls, inp },
      navigation: { avgPageLoad, avgTtfb, grade }
    },
    userBehavior: {
      frustrationSignals: { ... },
      engagementScore: number,
      interactionQuality: number
    },
    breakdowns: {
      byEventType: [...],
      byChannel: [...],
      byDevice: [...],
      byCountry: [...]
    },
    recentActivity: { recentEvents, activeUsersLastHour, conversionsToday },
    insights: [...]
  }
}
```

## API Endpoints

### GET `/api/analytics`

Returns sample analytics data.

**Query Parameters:**
- `count` (optional): Number of sample records to generate (default: 15)

**Example:**
```bash
GET /api/analytics?count=20
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: { ... }  // Your color palette
    }
  }
}
```

### Adding New Sections

1. Create a new component in `components/sections/`
2. Add it to the `Dashboard.tsx` views object
3. Add a navigation item in `Sidebar.tsx`

## Building for Production

```bash
npm run build
npm start
```

## Performance

- Optimized with Next.js App Router
- Server-side rendering for fast initial loads
- Client-side interactivity with React hooks
- Efficient re-renders with useMemo

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

