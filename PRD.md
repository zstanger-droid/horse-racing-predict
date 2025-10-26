# Horse Racing Predictor - Product Requirements Document

An AI-powered horse racing prediction system that leverages Gemini to analyze comprehensive performance metrics and identify the most likely winners across multiple races.

**Experience Qualities**:
1. **Data-Driven**: Transparent analysis showing which metrics influenced each prediction, building trust through clarity
2. **Professional**: Clean, focused interface that presents complex racing data in an organized, digestible format
3. **Actionable**: Quick identification of top predictions with clear confidence indicators for immediate decision-making

**Complexity Level**: Light Application (multiple features with basic state)
The app processes structured racing data through AI analysis, manages prediction state, and presents ranked results - suitable for a focused analytical tool without requiring complex backend systems.

## Essential Features

### Live Race Data Integration
- **Functionality**: Application connects to The Racing API to fetch real-time race data including racecards, horse information, jockey/trainer statistics, and comprehensive performance metrics. Due to CORS restrictions, requires a backend proxy server for browser access.
- **Purpose**: Provide access to live, accurate racing information from professional data sources for AI analysis
- **Trigger**: Automatic on app load, or manual refresh via "New Races" button
- **Progression**: App loads → Fetches racecards from API (via proxy) → For each race, retrieves detailed runner information → Enriches with horse/jockey/trainer analysis data → Displays race count → Ready for analysis
- **Success criteria**: Successfully connects through proxy server, handles rate limits gracefully, fetches up to 10 races with complete data, clear loading states, proper error handling for API failures, clear messaging if proxy is not configured

### Backend Proxy Server
- **Functionality**: A Node.js server that acts as an intermediary between the browser app and The Racing API, bypassing CORS restrictions while securely handling API credentials
- **Purpose**: Enable browser-based access to The Racing API which blocks direct browser requests due to CORS security policies
- **Trigger**: Started manually by developer before running the app, or deployed to a hosting platform for production use
- **Progression**: Developer starts proxy server → Proxy listens on port 3001 → Frontend configured to use proxy via environment variables → All API requests route through proxy → Proxy adds authentication and forwards to Racing API → Returns data to frontend
- **Success criteria**: Proxy server runs reliably, handles all Racing API endpoints, properly authenticates requests, returns data with correct CORS headers, includes health check endpoint, provides clear console logging, includes comprehensive documentation for setup and deployment

### API Connection Testing
- **Functionality**: Dedicated test panel that verifies connectivity to The Racing API through various endpoints (racecards, race details, horse data, jockey stats, trainer stats)
- **Purpose**: Help developers diagnose connection issues, verify proxy setup, and understand CORS restrictions
- **Trigger**: User navigates to "API Test" tab and clicks "Run API Connection Tests"
- **Progression**: Click test → Attempts connection to racecards endpoint → If successful, tests race details → Tests horse, jockey, and trainer endpoints → Displays results with timing and status → Shows detailed error messages if failures occur
- **Success criteria**: Clear visual feedback for each test (success/failure), helpful error messages that explain CORS issues, links to setup documentation, shows whether proxy mode is enabled, displays response times and data samples

### AI-Powered Race Analysis with Gemini
- **Functionality**: Gemini analyzes each race using the comprehensive metrics framework (performance, human influence, context, market signals, advanced modeling)
- **Purpose**: Apply sophisticated pattern recognition to identify winning probabilities based on multi-dimensional racing data
- **Trigger**: User clicks "Analyze All Races" button after data loads
- **Progression**: Click analyze → Progress bar shows race-by-race analysis → Gemini processes each race with detailed prompts → Results grouped by racecourse → Top 5 extracted
- **Success criteria**: Each race produces a ranked prediction with confidence level, analysis completes efficiently, reasoning is transparent and data-driven

### Racecourse-Grouped Display
- **Functionality**: Predictions are automatically organized by racecourse with visual grouping and racecourse-level summaries
- **Purpose**: Make it easy to focus on specific venues and see all races at a track together
- **Trigger**: Automatic after analysis completes
- **Progression**: Analysis completes → Results grouped by track name → Each track section shows race count and top pick → Races sorted by time → Expandable details
- **Success criteria**: Clear visual hierarchy, track-level insights visible, easy navigation between venues

### Top 5 Winners Selection
- **Functionality**: Automatically identifies the 5 highest-confidence predictions across all analyzed races
- **Purpose**: Surface the most promising opportunities from potentially large race cards
- **Trigger**: Automatic after all race analyses complete
- **Progression**: Analysis completes → System ranks all predictions by confidence → Top 5 extracted → Highlighted in dedicated "Best Bets" section → Exportable summary
- **Success criteria**: Clear visual distinction of top picks, sortable by confidence, shows key supporting metrics

### Prediction Details View
- **Functionality**: Expandable detailed breakdown showing which specific metrics influenced each prediction
- **Purpose**: Build user confidence and understanding through transparency in AI reasoning
- **Trigger**: User clicks on any prediction to expand details
- **Progression**: Click prediction card → Smooth expansion → Shows metric breakdown (form, jockey, pace, odds movement, etc.) → Color-coded strength indicators → Collapse on second click
- **Success criteria**: All contributing factors visible, visual hierarchy clear, metrics categorized logically

### Data Persistence & History
- **Functionality**: Saves analyzed races and predictions for later review and pattern learning
- **Purpose**: Enable users to track prediction accuracy and refine their understanding over time
- **Trigger**: Automatic save after each analysis, manual access via history tab
- **Progression**: Analysis completes → Auto-saves to KV store → History tab shows past sessions → Click to review → Compare predictions to actual results
- **Success criteria**: Data persists across sessions, searchable by date/track, can clear history

## Edge Case Handling

- **Incomplete Race Data**: API may return partial data - system fills in reasonable defaults and flags incomplete information in the UI
- **API Rate Limits**: Graceful handling with exponential backoff, user notification if rate limited, cached data remains accessible
- **Network Failures**: Retry logic with timeout handling, clear error messages, ability to use previously fetched data
- **Simultaneous Race Times**: Clear visual grouping by race time with proper scheduling across racecourses
- **Conflicting Signals**: AI explanation addresses contradictory metrics (e.g., strong form but poor draw) in reasoning
- **No Clear Winner**: Confidence scores reflect uncertainty, system may flag races as "too close to call"
- **Authentication Failures**: Clear error messaging if API credentials are invalid, instructions for updating credentials
- **Empty Race Cards**: Handle days with no races scheduled, provide informative messaging to user

## Design Direction

The design should evoke the sophistication of professional trading platforms - serious, data-rich, yet elegant. Think Bloomberg Terminal meets modern sports analytics. The interface should feel minimal yet information-dense, where every element serves the analytical purpose. The aesthetic should communicate precision, reliability, and professional-grade insights without unnecessary decoration.

## Color Selection

**Triadic color scheme** emphasizing data visualization clarity with psychological associations to winning, caution, and neutrality.

- **Primary Color**: Deep Racing Green (oklch(0.35 0.12 160)) - Evokes traditional racing silks and turf, communicates stability and professional analysis
- **Secondary Colors**: 
  - Charcoal Blue (oklch(0.25 0.03 250)) - Sophisticated neutral for cards and containers, reduces eye strain during data analysis
  - Warm Sand (oklch(0.85 0.04 85)) - Subtle highlight color for secondary information
- **Accent Color**: Golden Amber (oklch(0.70 0.15 75)) - Highlights top predictions and winning indicators, psychologically associated with gold medals and victory
- **Foreground/Background Pairings**:
  - Background (Soft Ivory oklch(0.97 0.01 95)): Deep Charcoal text (oklch(0.20 0.01 260)) - Ratio 12.8:1 ✓
  - Card (White oklch(1 0 0)): Racing Green text (oklch(0.35 0.12 160)) - Ratio 5.2:1 ✓
  - Primary (Racing Green oklch(0.35 0.12 160)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Secondary (Charcoal Blue oklch(0.25 0.03 250)): White text (oklch(1 0 0)) - Ratio 8.9:1 ✓
  - Accent (Golden Amber oklch(0.70 0.15 75)): Deep Charcoal text (oklch(0.20 0.01 260)) - Ratio 4.6:1 ✓
  - Muted (Light Grey oklch(0.93 0.01 260)): Slate text (oklch(0.45 0.02 260)) - Ratio 6.1:1 ✓

## Font Selection

Typography should communicate precision and analytical rigor while maintaining excellent readability for data-heavy content. **Inter** will serve as the primary typeface for its exceptional legibility at all sizes and neutral, professional character that doesn't distract from the data.

- **Typographic Hierarchy**:
  - H1 (App Title): Inter SemiBold/32px/tight letter-spacing (-0.02em) - Commands attention without overwhelming
  - H2 (Section Headers): Inter Medium/24px/normal - Clear sectioning for race groups
  - H3 (Race Names): Inter Medium/18px/normal - Individual race identification
  - Body (Metrics & Data): Inter Regular/15px/relaxed line-height (1.6) - Extended reading comfort
  - Small (Timestamps, Labels): Inter Medium/13px/wide letter-spacing (0.02em) - Uppercase for metadata
  - Numbers (Odds, Figures): Inter SemiBold/16px/tabular-nums - Monospaced digits for alignment

## Animations

Animations should feel precise and data-driven - think stock tickers and dashboard updates rather than playful bounces. Motion reinforces the flow of information processing and draws attention to confidence levels and analytical insights.

- **Purposeful Meaning**: Loading states use horizontal progress bars that feel like data processing; confidence scores animate in with smooth counting; top 5 winners cascade into view with subtle stagger to create hierarchy
- **Hierarchy of Movement**: Primary focus on analysis progress bar and confidence score reveals; secondary micro-interactions on hover states for expandable cards; minimal movement on static data to reduce distraction

## Component Selection

- **Components**:
  - **Card**: Primary container for each race prediction with hover states
  - **Accordion**: Expandable details for metric breakdowns within race cards
  - **Progress**: Linear progress during Gemini analysis phases
  - **Badge**: Confidence levels, class indicators, going conditions
  - **Tabs**: Switch between "Active Analysis", "Top 5 Picks", and "History"
  - **Textarea**: Multi-line input for pasting structured race data
  - **Button**: Primary CTA for "Analyze Races", secondary for "Add Race", ghost for card actions
  - **Scroll Area**: For race lists and metric breakdowns
  - **Separator**: Visual dividers between metric categories
  - **Alert**: Display API errors or data validation warnings
  
- **Customizations**:
  - Custom confidence meter component using Progress with gradient fill from muted to accent
  - Metric strength indicators using small Pills with color-coded backgrounds
  - Race time countdown component with live updates
  - Sticky "Top 5" summary bar that follows scroll
  
- **States**:
  - **Buttons**: Default with subtle border, hover lifts with shadow, active scales slightly down, disabled reduces opacity to 40%
  - **Cards**: Default flat, hover raises with gentle shadow and border highlight, selected state with accent border
  - **Inputs**: Default with border-input, focus with ring-2 ring-primary, error state with destructive border
  
- **Icon Selection**:
  - Horse (Horse icon) - Not available in Phosphor, will use Trophy for winners
  - Trophy - Top predictions and winner indicators
  - ChartBar - Analytics and metrics sections
  - ClockCountdown - Race timing information
  - TrendUp/TrendDown - Form and performance indicators
  - Star - Favorite or bookmark races
  - Lightning - Quick analysis actions
  - Info - Detailed metric explanations
  - WarningCircle - Missing data or low confidence alerts
  
- **Spacing**: Base spacing unit of 4px (Tailwind's 1 unit), generous padding within cards (p-6), section gaps of gap-8, tight grouping for related metrics (gap-2)

- **Mobile**: 
  - Single column layout for race cards
  - Collapsible top 5 bar becomes fixed bottom drawer
  - Tabs transform to horizontal scroll with snap points
  - Metric details default to collapsed, expand to full width
  - Touch-optimized hit areas (min 44px) for all interactive elements
  - Sticky analyze button floats at bottom right as FAB on mobile
