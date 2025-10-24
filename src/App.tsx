import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { Toaster } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Lightning, Trophy, ChartBar, ClockCountdown } from '@phosphor-icons/react';
import { RaceInputForm } from '@/components/RaceInputForm';
import { PredictionCard } from '@/components/PredictionCard';
import { RaceData, PredictionResult, AnalysisSession } from '@/lib/types';
import { analyzeAllRaces, selectTopFive } from '@/lib/analysis';
import { toast } from 'sonner';

function App() {
  const [races, setRaces] = useState<RaceData[]>([]);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [topFive, setTopFive] = useState<PredictionResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [history, setHistory] = useKV<AnalysisSession[]>('analysis-history', []);

  const handleAddRace = (race: RaceData) => {
    setRaces((currentRaces) => [...currentRaces, race]);
    toast.success(`Added ${race.raceName} to analysis queue`);
  };

  const handleAnalyze = async () => {
    if (races.length === 0) {
      toast.error('Please add at least one race before analyzing');
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    setPredictions([]);
    setTopFive([]);

    try {
      const results: PredictionResult[] = [];
      
      for (let i = 0; i < races.length; i++) {
        const prediction = await analyzeAllRaces([races[i]]);
        if (prediction && prediction.length > 0) {
          results.push(...prediction);
        }
        setProgress(((i + 1) / races.length) * 100);
      }

      setPredictions(results);
      const top5 = selectTopFive(results);
      setTopFive(top5);

      const session: AnalysisSession = {
        id: `session-${Date.now()}`,
        timestamp: Date.now(),
        predictions: results,
        topFive: top5,
      };

      setHistory((currentHistory) => [session, ...(currentHistory || [])]);

      toast.success(`Analysis complete! ${results.length} races analyzed`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Analysis failed');
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  const handleClearRaces = () => {
    setRaces([]);
    setPredictions([]);
    setTopFive([]);
    toast.info('Cleared all races');
  };

  const handleClearHistory = () => {
    setHistory([]);
    toast.info('Cleared analysis history');
  };

  const loadHistoricalSession = (session: AnalysisSession) => {
    setPredictions(session.predictions);
    setTopFive(session.topFive);
    toast.info('Loaded historical session');
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Horse Racing AI Predictor
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                AI-powered analysis using comprehensive performance metrics
              </p>
            </div>
            {races.length > 0 && (
              <Badge variant="secondary" className="text-base px-4 py-2">
                {races.length} {races.length === 1 ? 'race' : 'races'} queued
              </Badge>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="analysis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="analysis">
              <Lightning size={16} className="mr-2" />
              Analysis
            </TabsTrigger>
            <TabsTrigger value="top-picks">
              <Trophy size={16} className="mr-2" />
              Top 5 Picks
            </TabsTrigger>
            <TabsTrigger value="history">
              <ClockCountdown size={16} className="mr-2" />
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6">
            <RaceInputForm onAddRace={handleAddRace} />

            {races.length > 0 && (
              <div className="flex gap-4">
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1"
                  size="lg"
                >
                  <ChartBar size={20} className="mr-2" />
                  {isAnalyzing ? 'Analyzing...' : `Analyze ${races.length} Race${races.length !== 1 ? 's' : ''}`}
                </Button>
                <Button
                  onClick={handleClearRaces}
                  variant="outline"
                  disabled={isAnalyzing}
                  size="lg"
                >
                  Clear Queue
                </Button>
              </div>
            )}

            {isAnalyzing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Analyzing races...</span>
                  <span className="font-medium">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            {predictions.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">All Predictions</h2>
                  <span className="text-sm text-muted-foreground">
                    {predictions.length} {predictions.length === 1 ? 'result' : 'results'}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {predictions.map((prediction) => (
                    <PredictionCard key={prediction.raceId} prediction={prediction} />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="top-picks" className="space-y-6">
            {topFive.length === 0 ? (
              <Alert>
                <Trophy size={20} />
                <AlertDescription>
                  No predictions yet. Analyze some races to see your top 5 picks here.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Top 5 Best Bets</h2>
                  <p className="text-muted-foreground">
                    Highest confidence predictions across all analyzed races
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {topFive.map((prediction, idx) => (
                    <PredictionCard
                      key={prediction.raceId}
                      prediction={prediction}
                      rank={idx + 1}
                      isTopFive
                    />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            {!history || history.length === 0 ? (
              <Alert>
                <ClockCountdown size={20} />
                <AlertDescription>
                  No analysis history yet. Your previous sessions will appear here.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Analysis History</h2>
                  <Button onClick={handleClearHistory} variant="outline" size="sm">
                    Clear History
                  </Button>
                </div>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {history.map((session) => (
                      <div
                        key={session.id}
                        className="border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => loadHistoricalSession(session)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">
                            {new Date(session.timestamp).toLocaleString()}
                          </span>
                          <Badge variant="secondary">
                            {session.predictions.length} races
                          </Badge>
                        </div>
                        <Separator className="my-2" />
                        <div className="text-sm text-muted-foreground">
                          Top pick: {session.topFive[0]?.predictedWinner || 'N/A'} (
                          {session.topFive[0]?.confidence || 0}% confidence)
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;