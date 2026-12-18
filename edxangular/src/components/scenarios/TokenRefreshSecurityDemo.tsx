import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, RefreshCw, Key, Send, AlertTriangle, CheckCircle2, Lock, RotateCcw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const TokenRefreshSecurityDemo: React.FC = () => {
  // Token State
  const [tokenExpired, setTokenExpired] = useState(true);
  const [activeJwt, setActiveJwt] = useState('eyJhbGciOi_EXPIRED_TOKEN');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [queuedRequests, setQueuedRequests] = useState<string[]>([]);
  const [completedRequests, setCompletedRequests] = useState<string[]>([]);
  const [securityTab, setSecurityTab] = useState<'jwtRefresh' | 'xssSanitizer'>('jwtRefresh');

  // XSS Sandbox State
  const [dirtyHtmlInput, setDirtyHtmlInput] = useState('<b style="color:#f43f5e">Safe Text</b> <img src="x" onerror="alert(\'XSS Hack\')">');
  const [bypassSanitizer, setBypassSanitizer] = useState(false);

  const dispatchConcurrentApiCalls = () => {
    sounds.playClick();
    setQueuedRequests([]);
    setCompletedRequests([]);

    const endpoints = ['GET /api/user/profile', 'GET /api/orders/history', 'GET /api/notifications'];

    if (tokenExpired) {
      sounds.playError();
      setIsRefreshing(true);
      setQueuedRequests(endpoints);

      // Interceptor queues all 3, calls refresh endpoint:
      setTimeout(() => {
        // Refresh completes!
        setActiveJwt('eyJhbGciOi_FRESH_TOKEN_v2');
        setTokenExpired(false);
        setIsRefreshing(false);
        sounds.playSuccess();

        // Replay all 3 queued requests with new token:
        setQueuedRequests([]);
        setCompletedRequests([
          'GET /api/user/profile (200 OK with FRESH_TOKEN_v2)',
          'GET /api/orders/history (200 OK with FRESH_TOKEN_v2)',
          'GET /api/notifications (200 OK with FRESH_TOKEN_v2)',
        ]);
      }, 1200);
    } else {
      sounds.playSuccess();
      setCompletedRequests(endpoints.map(e => `${e} (200 OK)`));
    }
  };

  const resetToken = () => {
    sounds.playSwitch();
    setTokenExpired(true);
    setActiveJwt('eyJhbGciOi_EXPIRED_TOKEN');
    setQueuedRequests([]);
    setCompletedRequests([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" /> Production Security: 401 Refresh Queue & DomSanitizer
          </h3>
          <p className="text-xs text-slate-400">
            Simulate silent JWT token refresh queuing in functional interceptors, and test Angular's built-in XSS sanitization boundary.
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => { sounds.playSwitch(); setSecurityTab('jwtRefresh'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              securityTab === 'jwtRefresh' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. 401 Silent Refresh Queue
          </button>
          <button
            onClick={() => { sounds.playSwitch(); setSecurityTab('xssSanitizer'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              securityTab === 'xssSanitizer' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. XSS & DomSanitizer
          </button>
        </div>
      </div>

      {securityTab === 'jwtRefresh' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Interceptor Flow Simulator */}
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">Current JWT Status:</span>
              <span className={`px-2 py-0.5 rounded font-bold ${
                tokenExpired ? 'bg-rose-950 text-rose-400 border border-rose-500/30' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
              }`}>
                {tokenExpired ? 'EXPIRED (Simulated)' : 'VALID & ACTIVE'}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
              <span className="text-slate-500 block mb-1">Bearer Token:</span>
              <code className="text-slate-200">{activeJwt}</code>
            </div>

            <div className="flex gap-2">
              <button
                onClick={dispatchConcurrentApiCalls}
                disabled={isRefreshing}
                className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                {isRefreshing ? 'Refreshing Token & Queuing...' : 'Dispatch 3 Concurrent API Calls'}
              </button>
              <button
                onClick={resetToken}
                className="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs border border-slate-700"
                title="Expire token again"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* In-Flight Queuing Visualization */}
            <div className="space-y-2 min-h-[160px]">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                Interceptor Telemetry Queue
              </span>

              {isRefreshing && (
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                    POST /auth/refresh in progress...
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Paused in queue:
                    <ul className="list-disc list-inside mt-1 space-y-0.5 text-amber-200">
                      {queuedRequests.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {completedRequests.length > 0 && (
                <div className="space-y-1.5 font-mono text-xs">
                  {completedRequests.map((c, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{c}</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Architecture Code for 401 Refresh Interceptor */}
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
              Functional 401 Refresh Queue Pattern
            </span>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 space-y-1">
              <pre><code>{`export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  const authReq = token ? req.clone({
    setHeaders: { Authorization: \`Bearer \${token}\` }
  }) : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Queue parallel requests until refresh completes!
        return authService.refreshToken().pipe(
          switchMap(newToken => {
            const retryReq = req.clone({
              setHeaders: { Authorization: \`Bearer \${newToken}\` }
            });
            return next(retryReq);
          })
        );
      }
      return throwError(() => error);
    })
  );
};`}</code></pre>
            </div>
          </div>
        </div>
      ) : (
        /* XSS & DomSanitizer Tab */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
              Untrusted User HTML Input
            </span>

            <textarea
              value={dirtyHtmlInput}
              onChange={e => setDirtyHtmlInput(e.target.value)}
              className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-rose-500"
            />

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="text-xs font-bold text-slate-200 font-mono">bypassSecurityTrustHtml()</div>
                <div className="text-[10px] text-slate-500">Explicitly disables Angular XSS filter</div>
              </div>
              <button
                onClick={() => { sounds.playSwitch(); setBypassSanitizer(b => !b); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  bypassSanitizer ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                }`}
              >
                {bypassSanitizer ? 'DANGEROUS (Bypassed)' : 'SAFE (Angular Sanitizer Active)'}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-mono text-slate-400 block">Rendered HTML Output:</span>
              <div
                className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs min-h-[50px]"
                dangerouslySetInnerHTML={{
                  __html: bypassSanitizer ? dirtyHtmlInput : dirtyHtmlInput.replace(/onerror="[^"]*"/gi, '').replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                }}
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3 font-mono text-xs">
            <span className="text-xs uppercase tracking-wider text-slate-400 block">
              Angular Security Model: DomSanitizer
            </span>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 space-y-2">
              <p>
                By default, Angular treats all values as untrusted. When values are bound via <code className="text-rose-400">[innerHTML]="userComment"</code>, Angular’s sanitizer automatically neutralizes malicious script executions and strip dangerous event handlers like <code className="text-amber-300">onerror</code> or <code className="text-amber-300">onclick</code>.
              </p>
              <p className="text-emerald-400">
                Only use <code className="text-white">sanitizer.bypassSecurityTrustHtml()</code> when you 100% control the HTML source from your own trusted backend!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
