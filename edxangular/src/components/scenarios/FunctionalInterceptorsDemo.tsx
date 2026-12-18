import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, ShieldCheck, RefreshCw, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const FunctionalInterceptorsDemo: React.FC = () => {
  const [includeAuth, setIncludeAuth] = useState<boolean>(true);
  const [simulateServerError, setSimulateServerError] = useState<boolean>(false);
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'RETRYING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [requestHeaders, setRequestHeaders] = useState<Record<string, string>>({});
  const [responseLog, setResponseLog] = useState<string>('Ready to dispatch HTTP request...');

  const sendRequest = () => {
    sounds.playClick();
    setStatus('SENDING');
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'X-Client-Platform': 'Angular-18-Hydrated',
    };

    if (includeAuth) {
      headers['Authorization'] = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30...';
    }

    setRequestHeaders(headers);
    setResponseLog('Interceptor 1: authInterceptor injected headers...\nPassing req to next(req)...');

    setTimeout(() => {
      if (simulateServerError) {
        setStatus('RETRYING');
        setResponseLog(prev => prev + '\nInterceptor 2: Server responded 503. Retry policy active: waiting 500ms...');
        sounds.playError();

        setTimeout(() => {
          setStatus('ERROR');
          setResponseLog(prev => prev + '\nInterceptor 3: Retry failed! Global Error Handler captured HttpErrorResponse.');
        }, 600);
      } else {
        setStatus('SUCCESS');
        setResponseLog(prev => prev + '\nServer responded: HTTP 200 OK!\nPayload: { "mission": "Alpha Centauri", "status": "ACTIVE" }');
        sounds.playSuccess();
      }
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" /> Functional HTTP Interceptor Pipeline
          </h3>
          <p className="text-xs text-slate-400">
            Compose pure functional interceptors (<code className="text-emerald-400">HttpInterceptorFn</code>) without legacy class tokens.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
          <ShieldCheck className="w-3.5 h-3.5" /> Immutable req.clone()
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Pipeline Controls */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Interceptor Pipeline Configuration
          </span>

          <div className="space-y-3 font-mono text-xs">
            {/* Toggle 1: Auth Interceptor */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <div>
                <div className="font-bold text-slate-200">authInterceptor(req, next)</div>
                <div className="text-[10px] text-slate-500">Injects Bearer JWT from AuthService</div>
              </div>
              <button
                onClick={() => { sounds.playSwitch(); setIncludeAuth(a => !a); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  includeAuth ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {includeAuth ? 'ENABLED' : 'BYPASS'}
              </button>
            </div>

            {/* Toggle 2: Simulate 503 Server Error */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <div>
                <div className="font-bold text-slate-200">retryAndErrorInterceptor(req, next)</div>
                <div className="text-[10px] text-slate-500">Auto-retries on 503 Service Unavailable</div>
              </div>
              <button
                onClick={() => { sounds.playSwitch(); setSimulateServerError(s => !s); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  simulateServerError ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {simulateServerError ? 'FAIL (503)' : 'NORMAL (200)'}
              </button>
            </div>
          </div>

          <button
            onClick={sendRequest}
            disabled={status === 'SENDING' || status === 'RETRYING'}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            {status === 'SENDING' ? 'Dispatching Request...' : status === 'RETRYING' ? 'Retrying Failed Request...' : 'Trigger HttpClient.get("/api/v1/telemetry")'}
          </button>
        </div>

        {/* Right Side: Network Telemetry Console */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400 uppercase">Live Interceptor Pipeline Log</span>
            <span className={`px-2 py-0.5 rounded font-bold ${
              status === 'SUCCESS' ? 'bg-emerald-950 text-emerald-400' : status === 'ERROR' ? 'bg-rose-950 text-rose-400' : 'bg-slate-900 text-slate-400'
            }`}>
              STATUS: {status}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 min-h-[200px]">
            <pre><code>{responseLog}</code></pre>
            {Object.keys(requestHeaders).length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-800 text-slate-400 text-[11px]">
                <span className="text-slate-200 block mb-1 font-bold">Outgoing Headers (req.clone()):</span>
                {JSON.stringify(requestHeaders, null, 2)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
