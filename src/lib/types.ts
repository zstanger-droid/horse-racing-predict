export interface HorseMetrics {
  horseName: string;
  recentForm: string;
  speedFigure: number;
  weightCarried: number;
  courseDistanceRecord: string;
  daysSinceLastRun: number;
}

export interface HumanInfluence {
  jockeyName: string;
  jockeyWinRate: number;
  trainerName: string;
  trainerForm: number;
  comboHistory?: string;
}

export interface RaceContext {
  drawPosition: number;
  goingPreference: string;
  currentGoing: string;
  classShift: string;
}

export interface MarketSignals {
  currentOdds: number;
  openingOdds: number;
  oddsMovement: string;
  paceProfile?: string;
  headgearChanges?: string;
}

export interface AdvancedMetrics {
  normalizedSpeed?: number;
  accelerationProfile?: string;
  trainerROI?: number;
  historicalWinRate?: number;
}

export interface RaceData {
  id: string;
  raceName: string;
  trackName: string;
  distance: string;
  raceTime?: string;
  horses: {
    metrics: HorseMetrics;
    human: HumanInfluence;
    context: RaceContext;
    market: MarketSignals;
    advanced?: AdvancedMetrics;
  }[];
}

export interface PredictionResult {
  raceId: string;
  raceName: string;
  trackName: string;
  predictedWinner: string;
  confidence: number;
  reasoning: string;
  topThree: {
    horseName: string;
    probability: number;
    keyFactors: string[];
  }[];
  analysisBreakdown: {
    performance: number;
    humanFactor: number;
    context: number;
    market: number;
  };
}

export interface AnalysisSession {
  id: string;
  timestamp: number;
  predictions: PredictionResult[];
  topFive: PredictionResult[];
}