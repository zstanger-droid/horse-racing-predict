import { RaceData, PredictionResult } from './types';

export async function analyzeRace(race: RaceData): Promise<PredictionResult> {
  const raceDataStr = JSON.stringify(race.horses, null, 2);
  
  const promptText = `You are an expert horse racing analyst. Analyze the following race data and predict the most likely winner.

Race: ${race.raceName} at ${race.trackName}
Distance: ${race.distance}

Horses and their comprehensive data:
${raceDataStr}

Consider these key factors:
1. Horse Performance Metrics (recent form, speed figures, weight, course record, rest period)
2. Human Influence (jockey win rate, trainer form, jockey-trainer combinations)
3. Race Context (draw bias, going preference, class shift)
4. Market Signals (odds movement, pace maps, headgear changes)
5. Advanced Modeling (normalized speed, acceleration, trainer ROI, historical patterns)

Provide your analysis as a JSON object with the following structure:
{
  "predictedWinner": "horse name",
  "confidence": number between 0-100,
  "reasoning": "detailed explanation of why this horse is most likely to win",
  "topThree": [
    {
      "horseName": "name",
      "probability": number between 0-100,
      "keyFactors": ["factor 1", "factor 2", "factor 3"]
    }
  ],
  "analysisBreakdown": {
    "performance": number 0-100 (how strong the performance metrics are),
    "humanFactor": number 0-100 (jockey/trainer influence),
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