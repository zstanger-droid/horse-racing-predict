import { RaceData, PredictionResult } from './types';

export async function analyzeRace(race: RaceData): Promise<PredictionResult> {
  const raceDataStr = JSON.stringify(race.horses, null, 2);
  const raceTimeStr = race.raceTime ? `Race Time: ${race.raceTime}` : '';
  
  const promptText = `You are an expert horse racing analyst with deep knowledge of form analysis, pace dynamics, jockey/trainer statistics, and market signals. Analyze the following race data and predict the most likely winner.

Race: ${race.raceName} at ${race.trackName}
Distance: ${race.distance}
${raceTimeStr}

Horses and their comprehensive data:
${raceDataStr}

Apply sophisticated analysis across these key dimensions:
1. **Horse Performance Metrics**: Evaluate recent form patterns, speed figures, weight carried, course/distance record, and optimal rest periods
2. **Human Influence**: Assess jockey win rate, trainer form, jockey-trainer combination history and strike rates
3. **Race Context**: Analyze draw position bias for this track/distance, going preference vs current conditions, class shift implications
4. **Market Signals**: Interpret odds movement (shortening indicates confidence), opening vs current odds, pace profile setup
5. **Advanced Modeling**: Consider normalized speed ratings, acceleration profiles, trainer ROI patterns, historical win probabilities

Provide a detailed, data-driven analysis. Return your analysis as a JSON object with this EXACT structure:
{
  "predictedWinner": "horse name",
  "confidence": number between 0-100,
  "reasoning": "detailed 2-3 sentence explanation of why this horse is most likely to win, citing specific metrics and factors",
  "topThree": [
    {
      "horseName": "name",
      "probability": number between 0-100,
      "keyFactors": ["factor 1", "factor 2", "factor 3"]
    }
  ],
  "analysisBreakdown": {
    "performance": number 0-100 (how strong the performance metrics are),
    "humanFactor": number 0-100 (jockey/trainer influence strength),
    "context": number 0-100 (race conditions suitability),
    "market": number 0-100 (market confidence signals)
  }
}`;

  try {
    const response = await window.spark.llm(promptText, 'gpt-4o', true);
    const analysis = JSON.parse(response);
    
    return {
      raceId: race.id,
      raceName: race.raceName,
      trackName: race.trackName,
      predictedWinner: analysis.predictedWinner,
      confidence: analysis.confidence,
      reasoning: analysis.reasoning,
      topThree: analysis.topThree,
      analysisBreakdown: analysis.analysisBreakdown,
    };
  } catch (error) {
    throw new Error(`Failed to analyze race: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function analyzeAllRaces(races: RaceData[]): Promise<PredictionResult[]> {
  const predictions: PredictionResult[] = [];
  
  for (const race of races) {
    const prediction = await analyzeRace(race);
    predictions.push(prediction);
  }
  
  return predictions;
}

export function selectTopFive(predictions: PredictionResult[]): PredictionResult[] {
  return [...predictions]
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 5);
}