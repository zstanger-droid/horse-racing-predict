import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Trophy, ChartBar } from '@phosphor-icons/react';
import { PredictionResult } from '@/lib/types';

interface PredictionCardProps {
  prediction: PredictionResult;
  rank?: number;
  isTopFive?: boolean;
}

export function PredictionCard({ prediction, rank, isTopFive }: PredictionCardProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 75) return 'bg-accent text-accent-foreground';
    if (confidence >= 50) return 'bg-primary text-primary-foreground';
    return 'bg-secondary text-secondary-foreground';
  };

  return (
    <Card className={`transition-all hover:shadow-md ${isTopFive ? 'border-accent border-2' : ''}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {rank && (
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-accent-foreground font-semibold">
                  {rank}
                </div>
              )}
              <CardTitle className="text-lg">{prediction.raceName}</CardTitle>
            </div>
            <CardDescription className="uppercase tracking-wide text-xs font-medium">
              {prediction.trackName}
            </CardDescription>
          </div>
          <Badge className={getConfidenceColor(prediction.confidence)}>
            {prediction.confidence}% confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Trophy size={24} weight="duotone" className="text-accent flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Predicted Winner</p>
            <p className="text-xl font-semibold">{prediction.predictedWinner}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ChartBar size={16} weight="duotone" className="text-muted-foreground" />
            <p className="text-sm font-medium">Analysis Breakdown</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Performance</span>
                <span className="font-medium">{prediction.analysisBreakdown.performance}%</span>
              </div>
              <Progress value={prediction.analysisBreakdown.performance} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Human Factor</span>
                <span className="font-medium">{prediction.analysisBreakdown.humanFactor}%</span>
              </div>
              <Progress value={prediction.analysisBreakdown.humanFactor} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Race Context</span>
                <span className="font-medium">{prediction.analysisBreakdown.context}%</span>
              </div>
              <Progress value={prediction.analysisBreakdown.context} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Market Signals</span>
                <span className="font-medium">{prediction.analysisBreakdown.market}%</span>
              </div>
              <Progress value={prediction.analysisBreakdown.market} className="h-2" />
            </div>
          </div>
        </div>

        <Accordion type="single" collapsible>
          <AccordionItem value="details" className="border-0">
            <AccordionTrigger className="text-sm hover:no-underline py-2">
              View Detailed Analysis
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
              <div>
                <p className="text-sm font-medium mb-2">AI Reasoning</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{prediction.reasoning}</p>
              </div>

              {prediction.topThree && prediction.topThree.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-3">Top Contenders</p>
                  <div className="space-y-3">
                    {prediction.topThree.map((horse, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-muted rounded-md">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-background text-foreground text-xs font-semibold flex-shrink-0">
                          {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="font-medium text-sm">{horse.horseName}</p>
                            <span className="text-xs font-semibold text-muted-foreground">
                              {horse.probability}%
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {horse.keyFactors.map((factor, factorIdx) => (
                              <Badge key={factorIdx} variant="outline" className="text-xs">
                                {factor}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
