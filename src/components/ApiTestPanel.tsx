import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, 
  XCircle, 
  Warning, 
  Lightning, 
  ClockCountdown,
  Code,
  Info
} from '@phosphor-icons/react';
import { toast } from 'sonner';
import { ProxySetupGuide } from '@/components/ProxySetupGuide';

interface TestResult {
  endpoint: string;
  status: 'success' | 'error' | 'pending';
  statusCode?: number;
  message: string;
  duration?: number;
  data?: any;
}

const USE_PROXY = import.meta.env.VITE_USE_PROXY === 'true';
const PROXY_URL = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001/api';
const API_BASE_URL = USE_PROXY ? PROXY_URL : 'https://api.theracingapi.com/v1';

const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';

function getAuthHeaders(): HeadersInit {
  if (USE_PROXY) {
    return {
      'Content-Type': 'application/json',
    };
  }
  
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
        mode: 'cors',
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
      const errorMessage = error instanceof Error ? error.message : 'Network error';
      
      let detailedMessage = errorMessage;
      if (!USE_PROXY) {
        if (errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
          detailedMessage = 'CORS Error: The Racing API blocks browser requests. Set up a backend proxy to enable API access (see BACKEND_PROXY_GUIDE.md).';
        } else if (errorMessage.includes('cors')) {
          detailedMessage = 'CORS policy prevents direct browser access to The Racing API. Use a backend proxy server.';
        }
      } else {
        if (errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
          detailedMessage = `Cannot connect to proxy server at ${PROXY_URL}. Make sure it's running.`;
        }
      }
      
      return {
        endpoint: description,
        status: 'error',
        message: detailedMessage,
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
      {!USE_PROXY && (
        <ProxySetupGuide />
      )}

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
              <div className="space-y-2">
                <p className="font-medium">API Configuration:</p>
                <p className="text-sm">Mode: {USE_PROXY ? 'Proxy Server' : 'Direct (will fail due to CORS)'}</p>
                <p className="text-sm">Base URL: {API_BASE_URL}</p>
                {!USE_PROXY && (
                  <>
                    <p className="text-sm">Username: {API_USERNAME.substring(0, 8)}...</p>
                    <p className="text-sm">Authentication: Basic Auth</p>
                  </>
                )}
              </div>
            </AlertDescription>
          </Alert>

          {USE_PROXY ? (
            <Alert className="border-blue-200 bg-blue-50/50">
              <Info size={20} className="text-blue-600" />
              <AlertDescription>
                <p className="font-medium text-blue-900 mb-1">Proxy Mode Enabled</p>
                <p className="text-sm text-blue-800 mb-2">
                  The app is configured to use a backend proxy server at <code className="bg-blue-100 px-1 rounded">{PROXY_URL}</code>.
                  Make sure your proxy server is running before testing.
                </p>
                <p className="text-xs text-blue-700">
                  See <code className="bg-blue-100 px-1 rounded">BACKEND_PROXY_GUIDE.md</code> for setup instructions.
                </p>
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="border-yellow-200 bg-yellow-50/50">
              <Warning size={20} className="text-yellow-600" />
              <AlertDescription>
                <p className="font-medium text-yellow-900 mb-1">Direct API Mode (Will Fail)</p>
                <p className="text-sm text-yellow-800 mb-2">
                  The Racing API blocks direct browser requests due to CORS (Cross-Origin Resource Sharing) security policy. 
                  This is normal and doesn't mean the credentials are wrong - it's a server-side restriction that prevents browser-based access.
                </p>
                <p className="text-xs text-yellow-700">
                  To enable API access, set up a backend proxy server. See <code className="bg-yellow-100 px-1 rounded">BACKEND_PROXY_GUIDE.md</code> for detailed setup instructions.
                </p>
              </AlertDescription>
            </Alert>
          )}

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

          {testResults.length > 0 && overallStatus === 'failure' && (
            <>
              <Separator />
              <Alert className="border-blue-200 bg-blue-50/50">
                <Info size={20} className="text-blue-600" />
                <AlertDescription>
                  <AlertTitle className="text-blue-900 font-semibold mb-2">
                    {USE_PROXY ? 'Proxy Server Connection Failed' : 'Understanding the CORS Error'}
                  </AlertTitle>
                  <div className="text-sm text-blue-800 space-y-2">
                    {USE_PROXY ? (
                      <>
                        <p>
                          <strong>What happened:</strong> Cannot connect to the proxy server at {PROXY_URL}.
                        </p>
                        <p>
                          <strong>How to fix:</strong> Make sure your backend proxy server is running. See <code className="bg-blue-100 px-1 rounded">BACKEND_PROXY_GUIDE.md</code> for setup instructions.
                        </p>
                        <p>
                          <strong>Quick test:</strong> Open {PROXY_URL.replace('/api', '')}/health in your browser to verify the proxy is running.
                        </p>
                      </>
                    ) : (
                      <>
                        <p>
                          <strong>What happened:</strong> The browser blocked the request before it reached The Racing API. 
                          This is a security feature called CORS (Cross-Origin Resource Sharing).
                        </p>
                        <p>
                          <strong>Why it happens:</strong> The Racing API intentionally doesn't allow direct browser access to protect 
                          API credentials and prevent abuse. This is standard for professional APIs.
                        </p>
                        <p>
                          <strong>Are the credentials wrong?</strong> No! The credentials are valid, but they need to be used from a 
                          backend server, not from browser JavaScript.
                        </p>
                        <p>
                          <strong>How to fix:</strong> Set up a backend proxy server following the instructions in <code className="bg-blue-100 px-1 rounded">BACKEND_PROXY_GUIDE.md</code>. 
                          Then set environment variables <code className="bg-blue-100 px-1 rounded">VITE_USE_PROXY=true</code> and 
                          <code className="bg-blue-100 px-1 rounded">VITE_PROXY_URL=http://localhost:3001/api</code>.
                        </p>
                      </>
                    )}
                  </div>
                </AlertDescription>
              </Alert>
            </>
          )}

          {testResults.length === 0 && !isTesting && (
            <Alert>
              <Warning size={20} />
              <AlertDescription>
                <p className="font-medium mb-2">What This Test Does:</p>
                <p className="text-sm mb-3">
                  Attempts to connect to The Racing API endpoints to verify credentials and data access.
                </p>
                {USE_PROXY ? (
                  <>
                    <p className="font-medium mb-2">Proxy Mode:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Tests will connect through your backend proxy at {PROXY_URL}</li>
                      <li>Proxy server handles authentication with The Racing API</li>
                      <li>Make sure proxy is running before testing</li>
                      <li>See BACKEND_PROXY_GUIDE.md for setup instructions</li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="font-medium mb-2">Direct Mode (Will Fail Due to CORS):</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>The Racing API doesn't allow direct browser-based requests</li>
                      <li>This is a security feature to prevent credential exposure</li>
                      <li>Tests will fail even with valid credentials</li>
                      <li>To enable API access, set up a backend proxy (see BACKEND_PROXY_GUIDE.md)</li>
                    </ul>
                  </>
                )}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
