import { RaceData } from './types';

const API_BASE = 'https://api.theracingapi.com/v1';
const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';

const authHeader = 'Basic ' + btoa(`${API_USERNAME}:${API_PASSWORD}`);

interface CachedData<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CachedData<any>>();
const CACHE_DURATION = 5 * 60 * 1000;

async function fetchAPI<T>(endpoint: string, bustCache = false): Promise<T> {
  const cacheKey = endpoint;
  
  if (!bustCache) {
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data as T;
    }
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  cache.set(cacheKey, { data, timestamp: Date.now() });
  
  return data as T;
}

export async function fetchTodaysRaces(): Promise<RaceData[]> {
  try {
    const racecards = await fetchAPI<any>('/racecards/standard');
    
    if (!racecards?.racecards || !Array.isArray(racecards.racecards)) {
      throw new Error('Invalid racecards data structure');
    }

    const allRaces: RaceData[] = [];

    for (const racecard of racecards.racecards) {
      try {
        const enrichedRace = await enrichRaceData(racecard);
        if (enrichedRace) {
          allRaces.push(enrichedRace);
        }
      } catch (error) {
        console.error(`Failed to enrich race ${racecard.race_id}:`, error);
      }
    }

    return allRaces;
  } catch (error) {
    throw new Error(`Failed to fetch races: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

async function enrichRaceData(racecard: any): Promise<RaceData | null> {
  if (!racecard?.runners || !Array.isArray(racecard.runners)) {
    return null;
  }

  const horses = await Promise.all(
    racecard.runners.map(async (runner: any) => {
      try {
        const horseData = await getHorseEnrichment(runner);
        const jockeyData = await getJockeyEnrichment(runner);
        const trainerData = await getTrainerEnrichment(runner);

        const lastRunDate = runner.last_run_date ? new Date(runner.last_run_date) : null;
        const daysSinceLastRun = lastRunDate 
          ? Math.floor((Date.now() - lastRunDate.getTime()) / (1000 * 60 * 60 * 24))
          : 30;

        return {
          metrics: {
            horseName: runner.horse_name || 'Unknown',
            recentForm: runner.form || 'N/A',
            speedFigure: horseData?.speedRating || 85,
            weightCarried: runner.weight_lbs || runner.weight || 126,
            courseDistanceRecord: horseData?.courseDistanceRecord || 'Unknown',
            daysSinceLastRun,
          },
          human: {
            jockeyName: runner.jockey_name || 'Unknown',
            jockeyWinRate: jockeyData?.winRate || 15,
            trainerName: runner.trainer_name || 'Unknown',
            trainerForm: trainerData?.formRating || 20,
            comboHistory: trainerData?.jockeyCombo || 'N/A',
          },
          context: {
            drawPosition: runner.draw || runner.stall_draw || 1,
            goingPreference: runner.going_preference || 'Good',
            currentGoing: racecard.going || 'Good',
            classShift: racecard.race_class || racecard.class || 'Unknown',
          },
          market: {
            currentOdds: parseOdds(runner.forecast_price_decimal || runner.odds),
            openingOdds: parseOdds(runner.forecast_price_decimal || runner.odds) * 1.05,
            oddsMovement: 'stable',
            paceProfile: runner.pace_figure || 'Unknown',
            headgearChanges: runner.headgear || 'None',
          },
          advanced: {
            normalizedSpeed: horseData?.normalizedSpeed,
            accelerationProfile: horseData?.accelerationProfile,
            trainerROI: trainerData?.roi,
            historicalWinRate: horseData?.historicalWinRate,
          },
        };
      } catch (error) {
        console.error(`Failed to enrich runner ${runner.horse_name}:`, error);
        return createFallbackHorseData(runner, racecard);
      }
    })
  );

  return {
    id: racecard.race_id || `race-${Date.now()}-${Math.random()}`,
    raceName: racecard.race_name || racecard.race_title || 'Unknown Race',
    trackName: racecard.course_name || racecard.course || 'Unknown Track',
    distance: racecard.distance || racecard.race_distance || 'Unknown',
    raceTime: racecard.off_time || racecard.race_time,
    horses,
  };
}

function createFallbackHorseData(runner: any, racecard: any) {
  return {
    metrics: {
      horseName: runner.horse_name || 'Unknown',
      recentForm: runner.form || 'N/A',
      speedFigure: 85,
      weightCarried: runner.weight_lbs || runner.weight || 126,
      courseDistanceRecord: 'Unknown',
      daysSinceLastRun: 21,
    },
    human: {
      jockeyName: runner.jockey_name || 'Unknown',
      jockeyWinRate: 15,
      trainerName: runner.trainer_name || 'Unknown',
      trainerForm: 20,
    },
    context: {
      drawPosition: runner.draw || runner.stall_draw || 1,
      goingPreference: 'Good',
      currentGoing: racecard.going || 'Good',
      classShift: racecard.race_class || racecard.class || 'Unknown',
    },
    market: {
      currentOdds: parseOdds(runner.forecast_price_decimal || runner.odds),
      openingOdds: parseOdds(runner.forecast_price_decimal || runner.odds) * 1.05,
      oddsMovement: 'stable',
    },
  };
}

async function getHorseEnrichment(runner: any) {
  if (!runner.horse_id) return null;

  try {
    const [results, distanceTimes, standard] = await Promise.all([
      fetchAPI<any>(`/horses/${runner.horse_id}/results`).catch(() => null),
      fetchAPI<any>(`/horses/${runner.horse_id}/analysis/distance-times`).catch(() => null),
      fetchAPI<any>(`/horses/${runner.horse_id}/standard`).catch(() => null),
    ]);

    const recentWins = results?.results?.filter((r: any) => r.position === 1).length || 0;
    const totalRuns = results?.results?.length || 1;
    
    return {
      speedRating: standard?.speed_figure || calculateSpeedFromResults(results),
      courseDistanceRecord: formatCourseDistanceRecord(results),
      normalizedSpeed: distanceTimes?.average_time || 0,
      accelerationProfile: analyzeAcceleration(distanceTimes),
      historicalWinRate: (recentWins / totalRuns) * 100,
    };
  } catch (error) {
    return null;
  }
}

async function getJockeyEnrichment(runner: any) {
  if (!runner.jockey_id) return null;

  try {
    const results = await fetchAPI<any>(`/jockeys/${runner.jockey_id}/results`).catch(() => null);
    
    if (!results?.results) return null;

    const wins = results.results.filter((r: any) => r.position === 1).length;
    const total = results.results.length;

    return {
      winRate: total > 0 ? (wins / total) * 100 : 15,
    };
  } catch (error) {
    return null;
  }
}

async function getTrainerEnrichment(runner: any) {
  if (!runner.trainer_id) return null;

  try {
    const [results, jockeyAnalysis] = await Promise.all([
      fetchAPI<any>(`/trainers/${runner.trainer_id}/results`).catch(() => null),
      fetchAPI<any>(`/trainers/${runner.trainer_id}/analysis/jockeys`).catch(() => null),
    ]);

    const wins = results?.results?.filter((r: any) => r.position === 1).length || 0;
    const total = results?.results?.length || 1;
    const formRating = (wins / total) * 100;

    const jockeyCombo = jockeyAnalysis?.jockeys?.find(
      (j: any) => j.jockey_id === runner.jockey_id
    );

    return {
      formRating,
      roi: calculateROI(results?.results || []),
      jockeyCombo: jockeyCombo ? `${jockeyCombo.wins}/${jockeyCombo.runs}` : 'N/A',
    };
  } catch (error) {
    return null;
  }
}

function parseOdds(odds: any): number {
  if (typeof odds === 'number') return odds;
  if (typeof odds === 'string') {
    if (odds.includes('/')) {
      const [num, denom] = odds.split('/').map(Number);
      return (num / denom) + 1;
    }
    const parsed = parseFloat(odds);
    return isNaN(parsed) ? 5.0 : parsed;
  }
  return 5.0;
}

function calculateSpeedFromResults(results: any): number {
  if (!results?.results || results.results.length === 0) return 85;
  
  const recentResults = results.results.slice(0, 5);
  const avgPosition = recentResults.reduce((sum: number, r: any) => sum + (r.position || 10), 0) / recentResults.length;
  
  return Math.max(60, Math.min(120, 100 - (avgPosition - 1) * 5));
}

function formatCourseDistanceRecord(results: any): string {
  if (!results?.results) return 'Unknown';
  
  const relevantRaces = results.results.filter((r: any) => r.position && r.position <= 3).slice(0, 3);
  if (relevantRaces.length === 0) return 'No CD record';
  
  return relevantRaces.map((r: any) => r.position).join('-');
}

function analyzeAcceleration(distanceTimes: any): string {
  if (!distanceTimes?.times || distanceTimes.times.length === 0) return 'Unknown';
  
  const times = distanceTimes.times;
  if (times.length < 2) return 'Limited data';
  
  const trend = times[times.length - 1] - times[0];
  if (trend < 0) return 'Improving';
  if (trend > 0) return 'Declining';
  return 'Stable';
}

function calculateROI(results: any[]): number {
  if (!results || results.length === 0) return 0;
  
  let totalStake = results.length;
  let totalReturn = 0;
  
  results.forEach((result: any) => {
    if (result.position === 1 && result.odds) {
      totalReturn += parseOdds(result.odds);
    }
  });
  
  return ((totalReturn - totalStake) / totalStake) * 100;
}
