'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, BarChart3, Bell, Sparkles, CheckCircle2 } from 'lucide-react';

type TabType = 'doc' | 'dash' | 'alerts';

export default function DemoShowcase() {
  const [activeTab, setActiveTab] = useState<TabType>('doc');
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'incident', text: 'Slip incident logged in Room 14 — awaiting manager check', time: '3m ago', urgency: 'high' },
    { id: 2, type: 'compliance', text: 'Weekly water temperature log overdue — action required', time: '14m ago', urgency: 'medium' },
    { id: 3, type: 'task', text: 'Morning shift handover report signed off successfully', time: '22m ago', urgency: 'success' },
  ]);

  const [typingText, setTypingText] = useState('');
  const fullLogText = "Resident fell at 14:02. Standard post-fall protocol initiated. Vitals checked and stable (BP 120/80, Pulse 72). No visible injury. Manager alerted. Compliance log auto-saved.";

  useEffect(() => {
    if (activeTab !== 'doc') {
      setTypingText('');
      return;
    }

    setTypingText('');
    const interval = setInterval(() => {
      setTypingText((prev) => {
        if (prev.length >= fullLogText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + fullLogText.charAt(prev.length);
      });
    }, 25);

    return () => clearInterval(interval);
  }, [activeTab]);

  const dismissAlert = (id: number) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  };

  const resetAlerts = () => {
    setAlerts([
      { id: 1, type: 'incident', text: 'Slip incident logged in Room 14 — awaiting manager check', time: '3m ago', urgency: 'high' },
      { id: 2, type: 'compliance', text: 'Weekly water temperature log overdue — action required', time: '14m ago', urgency: 'medium' },
      { id: 3, type: 'task', text: 'Morning shift handover report signed off successfully', time: '22m ago', urgency: 'success' },
    ]);
  };

  const tabs = [
    { 
      id: 'doc' as TabType, 
      icon: <ClipboardList className="w-6 h-6 text-white" />, 
      title: 'Smart Documentation', 
      desc: 'Auto-populated care records that save hours of manual entry every shift. Voice-to-text transcriptions seamlessly compile detailed clinical notes with built-in compliance checks, freeing up valuable time for direct resident care.', 
      color: 'from-[#5ba3c4] to-[#4a8bad]' 
    },
    { 
      id: 'dash' as TabType, 
      icon: <BarChart3 className="w-6 h-6 text-white" />, 
      title: 'Live Dashboards', 
      desc: 'Real-time visibility into care activities, compliance, and team performance. Track daily logs, review incident statistics, and monitor critical regulatory targets in a single, beautiful unified workspace.', 
      color: 'from-[#5b5bde] to-[#3d3d9f]' 
    },
    {
      id: 'alerts' as TabType,
      icon: <Bell className="w-6 h-6 text-white" />,
      title: 'Instant Alerts',
      desc: 'Instant alerts ensure incidents are not missed and action can be taken immediately — before a small issue becomes a serious compliance or care risk.',
      color: 'from-[#d16ba0] to-[#b14d80]'
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* LEFT COLUMN: Interactive Mock Dashboard View */}
      <div className="lg:col-span-6 w-full relative animate-fade-left">
        {/* Decorative backdrop glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#5ba3c4]/20 to-[#d16ba0]/20 blur-2xl rounded-3xl transform scale-105" />
        
        {/* Glowing glass frame around dashboard */}
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] bg-[#0b1120]/90 backdrop-blur-2xl min-h-[480px] sm:min-h-[490px] flex flex-col font-sans ring-1 ring-white/10">
          
          {/* Header bar of simulated app */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e] shadow-[0_0_8px_#f43f5e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] shadow-[0_0_8px_#f59e0b]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
              <div className="ml-4 px-3 py-1 bg-black/40 rounded-md border border-white/5 flex items-center gap-2">
                <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide w-24 sm:w-40 text-left">Search records...</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
              </span>
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] flex items-center justify-center text-white text-[10px] font-bold border border-white/20">
                JD
              </div>
            </div>
          </div>

          {/* Dynamic Content Panel */}
          <div 
            className="flex-1 p-5 md:p-7 relative overflow-hidden flex flex-col text-slate-200"
            role="tabpanel"
            id={`tabpanel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
          >
            <AnimatePresence mode="wait">
              
              {/* TAB 1: Smart Documentation */}
              {activeTab === 'doc' && (
                <motion.div
                  key="doc"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h4 className="text-lg font-bold text-white tracking-tight">Incident Report</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Auto-drafting via shift transcript...</p>
                    </div>
                    <span className="text-[10px] bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                      <Sparkles className="w-3.5 h-3.5" /> AI Copilot Active
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                      <span className="text-slate-400 block mb-1 text-[10px] font-medium uppercase tracking-wider">Resident</span>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-white">AP</div>
                        <span className="font-semibold text-white text-sm">Arthur Pendelton</span>
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                      <span className="text-slate-400 block mb-1 text-[10px] font-medium uppercase tracking-wider">Event Type</span>
                      <span className="inline-block bg-rose-500/20 text-rose-300 border border-rose-500/20 px-2 py-0.5 rounded text-xs font-semibold">Fall (Minor)</span>
                    </div>
                  </div>

                  <div className="flex-1 bg-[#0f172a]/80 border border-white/10 rounded-xl p-4 flex flex-col relative group">
                    <div className="absolute top-4 right-4 text-[10px] text-slate-500 font-mono">{typingText.trim() ? typingText.trim().split(/\s+/).length : 0} words</div>
                    <span className="text-slate-500 block mb-3 text-[10px] uppercase font-bold tracking-widest">
                      Generated Clinical Note
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed font-mono flex-1" aria-live="polite" aria-atomic="true">
                      {typingText}
                      <span className="inline-block w-2 h-4 bg-[#5ba3c4] ml-1 animate-pulse align-middle" />
                    </p>
                    <div className="flex justify-end mt-4 pt-4 border-t border-white/10">
                      <button type="button" title="Demo only" className="bg-white text-slate-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 cursor-default opacity-80">
                        Review & Sign Off
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: Live Dashboards */}
              {activeTab === 'dash' && (
                <motion.div
                  key="dash"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h4 className="text-lg font-bold text-white tracking-tight">Home Overview</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Real-time metrics for current shift</p>
                    </div>
                    <button type="button" title="Demo only" className="text-[10px] bg-white/10 border border-white/20 hover:bg-white/15 text-white px-3 py-1.5 rounded-lg font-medium transition-colors cursor-default opacity-60">
                      Export PDF
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
                    {[
                      { label: 'Compliance', val: '98%', trend: '+1.2%', color: 'text-emerald-400', stroke: '#34d399' },
                      { label: 'Incidents', val: '2', trend: '-1', color: 'text-rose-400', stroke: '#fb7185' },
                      { label: 'Tasks Done', val: '45/48', trend: '94%', color: 'text-[#5ba3c4]', stroke: '#38bdf8' },
                    ].map((m, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 p-2 sm:p-3 rounded-xl backdrop-blur-sm relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-white/5 blur-xl group-hover:bg-white/10 transition-colors" />
                        <p className="text-[8px] sm:text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1 relative z-10 truncate" title={m.label}>{m.label}</p>
                        <div className="flex items-end gap-1 sm:gap-2 relative z-10">
                          <p className={`text-base sm:text-xl font-bold ${m.color} tracking-tight truncate`}>{m.val}</p>
                          <span className="text-[7px] sm:text-[9px] text-slate-500 mb-0.5 flex-shrink-0">{m.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Operational Graph Mock */}
                  <div className="flex-1 bg-[#0f172a]/80 border border-white/10 rounded-xl p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-semibold text-slate-300 text-xs">Activity Heatmap (Last 12h)</span>
                    </div>
                    <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2">
                      {[30, 45, 35, 60, 75, 50, 90, 80, 95, 70, 85, 100].map((h, i) => (
                        <div key={i} className="w-full flex flex-col items-center gap-2 group">
                          <div className="w-full h-24 sm:h-32 bg-white/5 rounded-t-sm relative flex items-end">
                            <div
                              className="w-full bg-gradient-to-t from-[#5ba3c4]/40 to-[#5ba3c4] rounded-t-sm transition-all duration-500 group-hover:brightness-125"
                              style={{ height: `${h}%` }}
                            />
                          </div>
                          <span className={`text-[7px] sm:text-[8px] text-slate-500 font-mono ${i % 2 === 0 ? 'inline' : 'hidden md:inline'}`}>
                            {(i*2)%12||12}{i<6?'a':'p'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: Instant Alerts */}
              {activeTab === 'alerts' && (
                <motion.div
                  key="alerts"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h4 className="text-lg font-bold text-white tracking-tight">Priority Alerts</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Needs immediate attention</p>
                    </div>
                    {alerts.length > 0 ? (
                      <span className="text-[10px] bg-rose-500/20 border border-rose-500/30 text-rose-300 px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" /> {alerts.length} Pending
                      </span>
                    ) : (
                      <button onClick={resetAlerts} className="text-[10px] bg-white/10 border border-white/20 text-white px-3 py-1.5 rounded-lg hover:bg-white/20 transition-all">
                        Reset Demo
                      </button>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 overflow-hidden">
                    <AnimatePresence>
                      {alerts.length > 0 ? (
                        alerts.map((alert) => (
                          <motion.div
                            key={alert.id}
                            initial={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between gap-4 backdrop-blur-sm group hover:bg-white/10 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${alert.urgency === 'high' ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' : alert.urgency === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                              <div>
                                <p className="text-sm font-semibold text-slate-200 leading-snug">{alert.text}</p>
                                <span className="text-[10px] text-slate-500 font-mono mt-1 block">{alert.time}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => dismissAlert(alert.id)}
                              className="px-3 py-1.5 bg-white/10 border border-white/10 hover:bg-white/20 text-[10px] font-bold text-white rounded-lg transition-all flex-shrink-0"
                            >
                              Resolve
                            </button>
                          </motion.div>
                        ))
                      ) : (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="h-full bg-white/5 border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-center p-6"
                        >
                          <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-3" />
                          <p className="text-sm font-bold text-white">Inbox Zero</p>
                          <p className="text-xs text-slate-400 mt-1">All priority alerts have been resolved.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Bottom simulated taskbar */}
          <div className="bg-[#0f172a] border-t border-white/10 px-6 py-2.5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <div className="flex items-center gap-3">
              <span>Secure TLS Active</span>
              <span className="w-px h-3 bg-slate-700" />
              <span>Sync: 0ms</span>
            </div>
            <span>v1.0.4-stable</span>
          </div>

        </div>
      </div>

      {/* RIGHT COLUMN: Tab Selection Lists */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4 animate-fade-right lg:self-stretch lg:py-1" role="tablist" aria-label="SympliCare AI interactive showcase tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full text-left flex items-start gap-4 p-4 md:p-5 rounded-2xl border transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950
              ${activeTab === tab.id
                ? 'bg-[#0f172a]/80 border-[#5ba3c4]/50 shadow-[0_10px_30px_-10px_rgba(91,163,196,0.3)] backdrop-blur-md relative z-10 scale-100 md:scale-[1.02]'
                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 scale-100'
              }`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tab.color} flex items-center justify-center text-xl flex-shrink-0 shadow-lg transition-transform duration-300
              ${activeTab === tab.id ? 'scale-110 ring-2 ring-white/20' : 'group-hover:scale-105'}`}>
              {tab.icon}
            </div>
            <div className="flex-1">
              <h4 className={`text-base font-bold mb-1 transition-colors ${activeTab === tab.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                {tab.title}
              </h4>
              <p className={`text-xs md:text-sm leading-relaxed transition-colors ${activeTab === tab.id ? 'text-slate-300' : 'text-slate-400'}`}>
                {tab.desc}
              </p>
            </div>
            
            {/* Active indicator arrow */}
            <div className={`flex-shrink-0 self-center transition-all duration-300 ${activeTab === tab.id ? 'opacity-100 translate-x-0 text-[#5ba3c4]' : 'opacity-0 -translate-x-4 text-slate-600'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </div>
          </button>
        ))}
      </div>

    </div>
  );
}
