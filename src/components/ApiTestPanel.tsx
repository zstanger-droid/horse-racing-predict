import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, 
  XCircle, 
  Warning, 
  Lightning, 
  ClockCountdown,
  Code
} from '@phosphor-icons/react';
import { toast } from 'sonner';

interface TestResult {
  endpoint: string;
  status: 'success' | 'error' | 'pending';
  statusCode?: number;
  message: string;
  duration?: number;
  data?: any;
}

const API_BASE_URL = 'https://api.theracingapi.com/v1';
const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';

function getAuthHeaders(): HeadersInit {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
  return {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json',
  };
}

export function ApiTestPanel() {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [overallStatus, setOverallStatus] = useState<'idle' | 'success' | 'partial' | 'failure'>('idle');

  const addResult = (result: TestResult) => {
    setTestResults(prev => [...prev, result]);
  };

  const testEndpoint = async (
    endpoint: string,
    description: string
  ): Promise<TestResult> => {
    const startTime = Date.now();
    
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: getAuthHeaders(),
      });

      const duration = Date.now() - startTime;
      const data = await response.json();

      if (!response.ok) {
        return {
          endpoint: description,
          status: 'error',
          statusCode: response.status,
          message: `HTTP ${response.status}: ${response.statusText}`,
          duration,
          data: data
        };
      }

      return {
        endpoint: description,
        status: 'success',
        statusCode: response.status,
        message: 'Success',
        duration,
        data: data
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      return {
        endpoint: description,
        status: 'error',
        message: error instanceof Error ? error.message : 'Network error',
        duration
      };
    }
  };

  const runFullTest = async () => {
    setIsTesting(true);
    setTestResults([]);
    setOverallStatus('idle');

    const results: TestResult[] = [];

    toast.info('Starting API connection tests...');

    const result1 = await testEndpoint('/racecards', 'Racecards Endpoint');
    addResult(result1);
    results.push(result1);

    if (result1.status === 'success' && result1.data?.racecards?.[0]?.race_id) {
      const raceId = result1.data.racecards[0].race_id;
      
      const result2 = await testEndpoint(
        `/racecards/${raceId}/standard`,
        `Race Details (${raceId})`
      );
      addResult(result2);
      results.push(result2);

      if (result2.status === 'success' && result2.data?.runners?.[0]) {
        const runner = result2.data.runners[0];

        if (runner.horse_id) {
          const result3 = await testEndpoint(
            `/horses/${runner.horse_id}/standard`,
            `Horse Data (${runner.horse_id})`
          );
          addResult(result3);
          results.push(result3);
        }

        if (runner.jockey_id) {
          const result4 = await testEndpoint(
            `/jockeys/${runner.jockey_id}/results`,
            `Jockey Data (${runner.jockey_id})`
          );
          addResult(result4);
          results.push(result4);
        }

        if (runner.trainer_id) {
          const result5 = await testEndpoint(
            `/trainers/${runner.trainer_id}/results`,
            `Trainer Data (${runner.trainer_id})`
          );
          addResult(result5);
          results.push(result5);
        }
      }
    }

    const successCount = results.filter(r => r.status === 'success').length;
    const totalCount = results.length;

    if (successCount === totalCount) {
      setOverallStatus('success');
      toast.success(`All ${totalCount} API tests passed!`);
    } else if (successCount > 0) {
      setOverallStatus('partial');
      toast.warning(`${successCount}/${totalCount} tests passed`);
    } else {
      setOverallStatus('failure');
      toast.error('All API tests failed');
    }

    setIsTesting(false);
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle size={20} weight="fill" className="text-green-600" />;
      case 'error':
        return <XCircle size={20} weight="fill" className="text-red-600" />;
      case 'pending':
        return <ClockCountdown size={20} weight="duotone" className="text-yellow-600" />;
    }
  };

  const getOverallBadge = () => {
    switch (overallStatus) {
      case 'success':
        return <Badge className="bg-green-600 text-white">All Tests Passed</Badge>;
      case 'partial':
        return <Badge className="bg-yellow-600 text-white">Partial Success</Badge>;
      case 'failure':
        return <Badge className="bg-red-600 text-white">Tests Failed</Badge>;
      default:
        return <Badge variant="outline">Not Tested</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Lightning size={28} weight="duotone" />
                API Connection Test
              </CardTitle>
              <CardDescription className="mt-2">
                Test connectivity to The Racing API endpoints
              </CardDescription>
            </div>
            {getOverallBadge()}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <Code size={20} />
            <AlertDescription>
              <div className="space-y-1">
                <p className="font-medium">API Configuration:</p>
                <p className="text-sm">Base URL: {API_BASE_URL}</p>
                <p className="text-sm">Username: {API_USERNAME.substring(0, 8)}...</p>
                <p className="text-sm">Authentication: Basic Auth</p>
              </div>
            </AlertDescription>
          </Alert>

          <Button 
            onClick={runFullTest} 
            disabled={isTesting}
            size="lg"
            className="w-full"
          >
            <Lightning size={20} className="mr-2" />
            {isTesting ? 'Testing...' : 'Run API Connection Tests'}
          </Button>

          {testResults.length > 0 && (
            <>
              <Separator />
              
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  Test Results
                  <Badge variant="secondary">
                    {testResults.filter(r => r.status === 'success').length}/{testResults.length} passed
                  </Badge>
                </h3>
                
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-3">
                    {testResults.map((result, idx) => (
                      <Card key={idx} className={`
                        ${result.status === 'success' ? 'border-green-200 bg-green-50/50' : ''}
                        ${result.status === 'error' ? 'border-red-200 bg-red-50/50' : ''}
                      `}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5">
                              {getStatusIcon(result.status)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <p className="font-medium text-sm">{result.endpoint}</p>
                                {result.duration && (
                                  <Badge variant="outline" className="text-xs">
                                    {result.duration}ms
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {result.message}
                                {result.statusCode && ` (${result.statusCode})`}
                              </p>
                              {result.status === 'success' && result.data && (
                                <details className="text-xs">
                                  <summary className="cursor-pointer text-primary hover:underline">
                                    View response data
                                  </summary>
                                  <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto max-h-40">
                                    {JSON.stringify(result.data, null, 2)}
                                  </pre>
                                </details>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </>
          )}

          {testResults.length === 0 && !isTesting && (
            <Alert>
              <Warning size={20} />
              <AlertDescription>
                Click the button above to test all API endpoints. This will verify:
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                  <li>Authentication credentials</li>
                  <li>Racecards endpoint access</li>
                  <li>Race details retrieval</li>
                  <li>Horse, jockey, and trainer data endpoints</li>
                  <li>Response times and data quality</li>
                </ul>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
