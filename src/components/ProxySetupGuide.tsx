import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Terminal, CheckCircle, ArrowRight, Play } from '@phosphor-icons/react';

export function ProxySetupGuide() {
  const isWindows = navigator.platform.toLowerCase().includes('win');
  const isMac = navigator.platform.toLowerCase().includes('mac');
  const isLinux = !isWindows && !isMac;

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Terminal size={24} weight="duotone" />
          Backend Proxy Setup Required
        </CardTitle>
        <CardDescription>
          Follow these steps to enable live racing data from The Racing API
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert className="bg-blue-50 border-blue-200">
          <AlertDescription>
            <AlertTitle className="text-blue-900 font-semibold mb-2">
              Why do I need this?
            </AlertTitle>
            <p className="text-sm text-blue-800">
              The Racing API blocks direct browser requests (CORS policy). A backend proxy server 
              runs on your computer and forwards requests securely. This is standard for professional APIs.
            </p>
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Badge className="mt-1 min-w-[32px] justify-center">1</Badge>
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Open a New Terminal</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Open a separate terminal window in your project directory
              </p>
              <div className="bg-muted p-3 rounded font-mono text-sm">
                cd /workspaces/spark-template
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight size={24} className="text-muted-foreground" />
          </div>

          <div className="flex items-start gap-3">
            <Badge className="mt-1 min-w-[32px] justify-center">2</Badge>
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Start the Proxy Server</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Run one of these commands:
              </p>
              
              {isWindows && (
                <div className="space-y-2">
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    start-proxy.bat
                  </div>
                  <p className="text-xs text-muted-foreground">Or:</p>
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    node proxy-server.js
                  </div>
                </div>
              )}

              {(isMac || isLinux) && (
                <div className="space-y-2">
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    ./start-proxy.sh
                  </div>
                  <p className="text-xs text-muted-foreground">Or:</p>
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    node proxy-server.js
                  </div>
                </div>
              )}

              <Alert className="mt-3 bg-yellow-50 border-yellow-200">
                <AlertDescription className="text-sm text-yellow-800">
                  <strong>Important:</strong> Keep this terminal window open while using the app!
                </AlertDescription>
              </Alert>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight size={24} className="text-muted-foreground" />
          </div>

          <div className="flex items-start gap-3">
            <Badge className="mt-1 min-w-[32px] justify-center">3</Badge>
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Configure the App</h4>
              <p className="text-sm text-muted-foreground mb-2">
                The proxy script automatically creates a <code className="bg-muted px-1 rounded">.env</code> file.
                If needed, create it manually:
              </p>
              <div className="bg-muted p-3 rounded font-mono text-sm">
                VITE_USE_PROXY=true<br />
                VITE_PROXY_URL=http://localhost:3001/api
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight size={24} className="text-muted-foreground" />
          </div>

          <div className="flex items-start gap-3">
            <Badge className="mt-1 min-w-[32px] justify-center">4</Badge>
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Restart the Spark App</h4>
              <p className="text-sm text-muted-foreground mb-2">
                After creating the <code className="bg-muted px-1 rounded">.env</code> file, 
                restart your development server:
              </p>
              <div className="bg-muted p-3 rounded font-mono text-sm">
                # Press Ctrl+C to stop, then:<br />
                npm run dev
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <CheckCircle size={32} weight="duotone" className="text-green-600" />
          </div>

          <div className="flex items-start gap-3">
            <Badge className="mt-1 min-w-[32px] justify-center bg-green-600">✓</Badge>
            <div className="flex-1">
              <h4 className="font-semibold mb-2 text-green-700">Test the Connection</h4>
              <p className="text-sm text-muted-foreground">
                Go to the <strong>API Test</strong> tab and click <strong>"Run API Connection Tests"</strong>.
                All tests should pass with green checkmarks!
              </p>
            </div>
          </div>
        </div>

        <Alert className="bg-green-50 border-green-200">
          <Play size={20} className="text-green-600" />
          <AlertDescription>
            <AlertTitle className="text-green-900 font-semibold mb-2">
              What to expect when running
            </AlertTitle>
            <p className="text-sm text-green-800 mb-2">
              You'll see output like this in your proxy terminal:
            </p>
            <div className="bg-green-900 text-green-100 p-3 rounded font-mono text-xs">
              🚀 Racing API Proxy Server<br />
              📡 Server running on http://localhost:3001<br />
              🔗 Proxying requests to https://api.theracingapi.com/v1<br />
              ✅ CORS enabled
            </div>
          </AlertDescription>
        </Alert>

        <div className="pt-4 border-t">
          <p className="text-sm text-muted-foreground">
            📖 For detailed troubleshooting and production deployment instructions, 
            see <code className="bg-muted px-1 rounded">PROXY_SETUP.md</code>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
