import { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Terminal, X, CheckCircle, WarningCircle } from '@phosphor-icons/react';

export function ProxyStartupBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [proxyStatus, setProxyStatus] = useState<'checking' | 'running' | 'stopped'>('checking');
  const USE_PROXY = import.meta.env.VITE_USE_PROXY === 'true';
  const PROXY_URL = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001';

  useEffect(() => {
    const checkProxyStatus = async () => {
      if (!USE_PROXY) {
        setProxyStatus('stopped');
        return;
      }

      try {
        const healthUrl = PROXY_URL.replace('/api', '/health');
        const response = await fetch(healthUrl, { 
          method: 'GET',
          signal: AbortSignal.timeout(2000),
        });
        
        if (response.ok) {
          setProxyStatus('running');
          setTimeout(() => setIsVisible(false), 5000);
        } else {
          setProxyStatus('stopped');
        }
      } catch (error) {
        setProxyStatus('stopped');
      }
    };

    checkProxyStatus();
    const interval = setInterval(checkProxyStatus, 10000);
    return () => clearInterval(interval);
  }, [USE_PROXY, PROXY_URL]);

  if (!isVisible) return null;

  if (proxyStatus === 'running') {
    return (
      <Alert className="relative border-green-200 bg-green-50 mb-6">
        <CheckCircle size={20} className="text-green-600" />
        <AlertTitle className="text-green-900">
          Proxy Server Connected ✓
        </AlertTitle>
        <AlertDescription className="text-green-800">
          Your backend proxy is running at <code className="bg-green-100 px-1 rounded">{PROXY_URL}</code>. 
          You're ready to fetch live racing data!
        </AlertDescription>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 h-6 w-6 p-0"
          onClick={() => setIsVisible(false)}
        >
          <X size={16} />
        </Button>
      </Alert>
    );
  }

  if (proxyStatus === 'stopped') {
    return (
      <Alert className="relative border-orange-200 bg-orange-50 mb-6">
        <WarningCircle size={20} className="text-orange-600" />
        <AlertTitle className="text-orange-900 flex items-center gap-2">
          <Terminal size={18} />
          Backend Proxy Required
        </AlertTitle>
        <AlertDescription className="text-orange-800 space-y-3">
          <p className="font-semibold">
            To fetch live racing data, start the proxy server:
          </p>
          <div className="bg-orange-900 text-orange-100 px-3 py-2 rounded font-mono text-sm">
            node proxy-server.js
          </div>
          <p className="text-sm">
            Open a <strong>new terminal</strong>, run the command above, and keep it open. 
            See the <strong>API Test</strong> tab for detailed instructions.
          </p>
        </AlertDescription>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 h-6 w-6 p-0"
          onClick={() => setIsVisible(false)}
        >
          <X size={16} />
        </Button>
      </Alert>
    );
  }

  return (
    <Alert className="relative border-blue-200 bg-blue-50 mb-6">
      <Terminal size={20} className="text-blue-600 animate-pulse" />
      <AlertTitle className="text-blue-900">
        Checking Proxy Connection...
      </AlertTitle>
      <AlertDescription className="text-blue-800">
        Looking for backend proxy at {PROXY_URL}
      </AlertDescription>
    </Alert>
  );
}
