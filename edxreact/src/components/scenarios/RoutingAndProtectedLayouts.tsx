import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Lock, 
  Unlock, 
  ArrowRight, 
  ArrowLeft, 
  ShieldAlert, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Home, 
  LogIn, 
  LogOut, 
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { sounds } from '../../utils/sound';

export const RoutingAndProtectedLayouts: React.FC = () => {
  // Simulated Router State
  const [currentPath, setCurrentPath] = useState<string>('/app/dashboard');
  const [history, setHistory] = useState<string[]>(['/app/dashboard']);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [searchParamFilter, setSearchParamFilter] = useState<string>('all');
  const [redirectNotice, setRedirectNotice] = useState<string | null>(null);

  // Dynamic user id param
  const [selectedUserId, setSelectedUserId] = useState<string>('usr-402');

  const navigate = (to: string) => {
    sounds.playClick();
    
    // Protected Route Guard Logic
    if (to.startsWith('/app') && !isAuthenticated) {
      sounds.playError();
      setRedirectNotice(`Redirected: Path "${to}" is protected. Please log in first!`);
      const newHistory = [...history.slice(0, historyIndex + 1), '/login'];
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setCurrentPath('/login');
      setTimeout(() => setRedirectNotice(null), 4000);
      return;
    }

    setRedirectNotice(null);
    const newHistory = [...history.slice(0, historyIndex + 1), to];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentPath(to);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      sounds.playSwitch();
      setHistoryIndex(i => i - 1);
      setCurrentPath(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      sounds.playSwitch();
      setHistoryIndex(i => i + 1);
      setCurrentPath(history[historyIndex + 1]);
    }
  };

  const toggleAuth = () => {
    sounds.playSwitch();
    setIsAuthenticated(auth => {
      const next = !auth;
      if (!next && currentPath.startsWith('/app')) {
        navigate('/login');
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                Production Ecosystem
              </span>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" /> Client-Side Routing & Protected Layouts
              </h4>
            </div>
            <p className="text-xs text-slate-400">
              Interactive simulator for React Router / TanStack Router: nested <code className="text-cyan-300">&lt;Outlet /&gt;</code> layouts, dynamic URL parameters (<code className="text-cyan-300">/users/:id</code>), query strings, and authentication route guards.
            </p>
          </div>

          <button
            onClick={toggleAuth}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              isAuthenticated
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                : 'bg-rose-950 text-rose-400 border border-rose-500/40'
            }`}
          >
            {isAuthenticated ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>Session: {isAuthenticated ? 'Authenticated (Token Valid)' : 'Logged Out (Public Guest)'}</span>
          </button>
        </div>

        {/* Browser Chrome Address Bar */}
        <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              onClick={goBack}
              disabled={historyIndex === 0}
              className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 disabled:opacity-30"
              title="Back"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={goForward}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 disabled:opacity-30"
              title="Forward"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300">
            <span className="text-slate-600 select-none">https://react.edxpro.in</span>
            <span className="text-cyan-400 font-bold">{currentPath}</span>
            {currentPath.includes('analytics') && (
              <span className="text-amber-400">?filter={searchParamFilter}</span>
            )}
          </div>
        </div>
      </div>

      {redirectNotice && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl bg-rose-950/60 border border-rose-500 text-rose-200 text-xs flex items-center gap-2"
        >
          <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{redirectNotice}</span>
        </motion.div>
      )}

      {/* Main Viewport Window */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
        {/* Navigation Link Bar */}
        <div className="p-3 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                currentPath === '/' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Home className="w-3 h-3" /> Home (Public)
            </button>

            <button
              onClick={() => navigate('/app/dashboard')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                currentPath === '/app/dashboard' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard className="w-3 h-3" /> Dashboard (Protected)
            </button>

            <button
              onClick={() => navigate(`/app/users/${selectedUserId}`)}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                currentPath.startsWith('/app/users') ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-3 h-3" /> /users/:id
            </button>

            <button
              onClick={() => navigate('/app/analytics')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                currentPath === '/app/analytics' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3 h-3" /> ?searchParams
            </button>
          </div>

          <div>
            {isAuthenticated ? (
              <button
                onClick={toggleAuth}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-mono"
              >
                <LogOut className="w-3 h-3" /> Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  toggleAuth();
                  navigate('/app/dashboard');
                }}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono"
              >
                <LogIn className="w-3 h-3" /> Sign In
              </button>
            )}
          </div>
        </div>

        {/* View Content Renderer */}
        <div className="p-6 min-h-[220px]">
          {/* Public Home */}
          {currentPath === '/' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <span className="text-[10px] font-mono text-cyan-400 uppercase bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                Route: / (Public Home Page)
              </span>
              <h3 className="text-lg font-bold text-slate-100">Welcome to Enterprise Mission Hub</h3>
              <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                This is a publicly accessible route. Anyone can view this page without authenticating. Try clicking <code className="text-cyan-300">Dashboard</code> above to test the Protected Route Guard!
              </p>
              <button
                onClick={() => navigate('/app/dashboard')}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors"
              >
                Enter App Dashboard →
              </button>
            </motion.div>
          )}

          {/* Login Page */}
          {currentPath === '/login' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-sm mx-auto text-center space-y-4 py-4">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">Authentication Required</h3>
                <p className="text-xs text-slate-400 mt-1">Please authenticate to access protected layouts.</p>
              </div>
              <button
                onClick={() => {
                  sounds.playLevelUp();
                  setIsAuthenticated(true);
                  navigate('/app/dashboard');
                }}
                className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-md shadow-cyan-500/20 transition-all"
              >
                Simulate Sign-In (Token Granted)
              </button>
            </motion.div>
          )}

          {/* Protected Nested Layout (/app/*) */}
          {currentPath.startsWith('/app') && (
            <div className="space-y-4">
              {/* Layout Chrome Badge */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4" /> &lt;ProtectedAppLayout&gt; (Persistent Shell)
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  Only the &lt;Outlet /&gt; swaps below!
                </span>
              </div>

              {/* The Outlet Area */}
              <div className="p-4 rounded-xl bg-slate-950 border border-dashed border-cyan-500/40 min-h-[140px]">
                {currentPath === '/app/dashboard' && (
                  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                    <span className="text-[10px] font-mono text-cyan-400">Nested Child: &lt;DashboardHome /&gt;</span>
                    <h4 className="text-sm font-bold text-slate-200">System Overview & Cluster Telemetry</h4>
                    <p className="text-xs text-slate-400">
                      All cluster nodes are nominal. Notice how changing nested routes swaps this inner content without re-rendering the outer layout shell!
                    </p>
                  </motion.div>
                )}

                {currentPath.startsWith('/app/users') && (
                  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-cyan-400">Dynamic Route: useParams() =&gt; &#123; id: "{selectedUserId}" &#125;</span>
                      <div className="flex gap-1.5">
                        {['usr-402', 'usr-819', 'usr-999'].map(id => (
                          <button
                            key={id}
                            onClick={() => {
                              setSelectedUserId(id);
                              navigate(`/app/users/${id}`);
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                              selectedUserId === id ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
                            }`}
                          >
                            :{id}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                      <div>Profile Name: <strong className="text-slate-100">Engineer #{selectedUserId}</strong></div>
                      <div>Assigned Node: <span className="text-indigo-400">Fleet Cluster US-EAST</span></div>
                    </div>
                  </motion.div>
                )}

                {currentPath === '/app/analytics' && (
                  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-amber-400">useSearchParams() =&gt; filter="{searchParamFilter}"</span>
                      <div className="flex gap-1.5">
                        {['all', 'critical', 'resolved'].map(f => (
                          <button
                            key={f}
                            onClick={() => setSearchParamFilter(f)}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize ${
                              searchParamFilter === f ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                      Filtered by query parameter <code className="text-amber-300">?filter={searchParamFilter}</code>. URL state is bookmarkable and shareable!
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
