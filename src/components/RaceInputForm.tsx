import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from '@phosphor-icons/react';
import { RaceData } from '@/lib/types';

interface RaceInputFormProps {
  onAddRace: (race: RaceData) => void;
}

export function RaceInputForm({ onAddRace }: RaceInputFormProps) {
  const [raceName, setRaceName] = useState('');
  const [trackName, setTrackName] = useState('');
  const [distance, setDistance] = useState('');
  const [raceData, setRaceData] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const parsedHorses = JSON.parse(raceData);
      
      const race: RaceData = {
        id: `race-${Date.now()}`,
        raceName,
        trackName,
        distance,
        horses: Array.isArray(parsedHorses) ? parsedHorses : [parsedHorses],
      };
      
      onAddRace(race);
      
      setRaceName('');
      setTrackName('');
      setDistance('');
      setRaceData('');
    } catch (error) {
      alert('Invalid JSON format. Please check your race data.');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Race Data</CardTitle>
        <CardDescription>
          Enter race details and horse data for AI analysis
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="race-name">Race Name</Label>
              <Input
                id="race-name"
                value={raceName}
                onChange={(e) => setRaceName(e.target.value)}
                placeholder="e.g., 3:30 Handicap Stakes"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="track-name">Track Name</Label>
              <Input
                id="track-name"
                value={trackName}
                onChange={(e) => setTrackName(e.target.value)}
                placeholder="e.g., Ascot"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="distance">Distance</Label>
              <Input
                id="distance"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="e.g., 1m 2f"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="race-data">Horse Data (JSON format)</Label>
            <Textarea
              id="race-data"
              value={raceData}
              onChange={(e) => setRaceData(e.target.value)}
              placeholder={`Paste structured horse data as JSON array:\n[\n  {\n    "metrics": { "horseName": "...", "recentForm": "...", ... },\n    "human": { "jockeyName": "...", ... },\n    "context": { "drawPosition": 5, ... },\n    "market": { "currentOdds": 3.5, ... }\n  }\n]`}
              className="font-mono text-sm min-h-[200px]"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            <Plus size={20} className="mr-2" />
            Add Race to Analysis Queue
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
