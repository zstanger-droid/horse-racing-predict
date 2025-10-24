import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock } from '@phosphor-icons/react';
import { PredictionResult } from '@/lib/types';
import { PredictionCard } from './PredictionCard';

interface RacesByTrack {
  [trackName: string]: PredictionResult[];
}

interface RacecourseSectionProps {
  predictions: PredictionResult[];
}

export function RacecourseSection({ predictions }: RacecourseSectionProps) {
  const racesByTrack: RacesByTrack = predictions.reduce((acc, prediction) => {
    if (!acc[prediction.trackName]) {
      acc[prediction.trackName] = [];
    }
    acc[prediction.trackName].push(prediction);
    return acc;
  }, {} as RacesByTrack);

  const trackNames = Object.keys(racesByTrack).sort();

  if (trackNames.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      {trackNames.map((trackName) => {
        const trackRaces = racesByTrack[trackName];
        const topPick = [...trackRaces].sort((a, b) => b.confidence - a.confidence)[0];

        return (
          <div key={trackName} className="space-y-4">
            <Card className="border-primary/20 bg-card/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin size={24} weight="duotone" className="text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{trackName}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Clock size={16} />
                        {trackRaces.length} {trackRaces.length === 1 ? 'race' : 'races'} analyzed
                      </CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                      Top Pick
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">{topPick.predictedWinner}</span>
                      <Badge variant="secondary">
                        {topPick.confidence}%
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 gap-4 pl-4 border-l-2 border-primary/20">
              {trackRaces
                .sort((a, b) => {
                  const timeA = a.raceName.match(/\d+:\d+/)?.[0] || '';
                  const timeB = b.raceName.match(/\d+:\d+/)?.[0] || '';
                  return timeA.localeCompare(timeB);
                })
                .map((prediction) => (
                  <PredictionCard key={prediction.raceId} prediction={prediction} />
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
