import React from 'react';
import { TabType } from '../types';
import { 
  Clapperboard, 
  Film, 
  Sparkles, 
  Lock, 
  Mic2, 
  ShieldCheck, 
  Download, 
  Save, 
  Layers, 
  CheckCircle2,
  Sliders
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface TopNavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOpenAiGenerator: () => void;
  onOpenExport: () => void;
  onSaveProject: () => void;
  confidenceScore: number;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  activeTab,
  onTabChange,
  onOpenAiGenerator,
  onOpenExport,
  onSaveProject,
  confidenceScore,
}) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'preview', label: 'Preview', icon: <Film className="w-4 h-4" /> },
    { id: 'storyboard', label: 'Storyboard', icon: <Layers className="w-4 h-4" /> },
    { id: 'genlock', label: 'Gen-Lock', icon: <Lock className="w-4 h-4" />, badge: `${confidenceScore}%` },
    { id: 'script-voice', label: 'Script & Voice', icon: <Mic2 className="w-4 h-4" /> },
    { id: 'compliance', label: 'Captions & Compliance', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  const handleTabClick = (tabId: TabType) => {
    audioDirector.playSfx('click');
    onTabChange(tabId);
  };

  return (
    <header className="h-14 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between z-30 sticky top-0">
      {/* Left: Brand & Engine Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white shadow-sm">
          D
        </div>
        <div>
          <h1 className="text-xs sm:text-sm font-bold text-white leading-none">
            AI Product Documentary Director
          </h1>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-mono">
            V1.0 • Gen-Lock Continuity Engine
          </p>
        </div>
      </div>

      {/* Center: Navigation Tabs */}
      <nav className="hidden lg:flex gap-1 h-full pt-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-medium transition-all duration-150 cursor-pointer align-bottom ${
                isActive
                  ? 'bg-slate-800 text-white rounded-t-md border-b-2 border-red-600 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                    isActive ? 'bg-red-950 text-red-300 border border-red-500/30' : 'bg-emerald-950/50 text-emerald-400 border border-emerald-850'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: Project Complete Status & Action Buttons */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Status Badge */}
        <div className="hidden xl:flex items-center space-x-2 bg-emerald-950/30 px-3 py-1 rounded border border-emerald-800/50 text-[10px] font-mono text-emerald-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>PROJECT COMPLETE: 32s</span>
        </div>

        {/* AI Generator Button */}
        <button
          onClick={() => {
            audioDirector.playSfx('generate');
            onOpenAiGenerator();
          }}
          className="flex items-center space-x-1.5 bg-slate-800 text-[11px] px-3 py-1.5 rounded border border-slate-700 hover:bg-slate-700 font-medium text-white cursor-pointer transition-all active:scale-95"
        >
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">AI Director</span>
        </button>

        {/* Save Project Button */}
        <button
          onClick={() => {
            audioDirector.playSfx('lock');
            onSaveProject();
          }}
          className="flex items-center space-x-1.5 bg-slate-800 text-[11px] px-3 py-1.5 rounded border border-slate-700 hover:bg-slate-700 font-medium text-slate-300 cursor-pointer transition-all active:scale-95"
        >
          <Save className="w-3 h-3 text-slate-500" />
          <span className="hidden sm:inline">Save Project</span>
        </button>

        {/* Export / Download Button */}
        <button
          onClick={() => {
            audioDirector.playSfx('subdrop');
            onOpenExport();
          }}
          className="flex items-center space-x-1.5 bg-red-600 text-[11px] px-3 py-1.5 rounded text-white hover:bg-red-700 font-medium cursor-pointer transition-all active:scale-95"
        >
          <Download className="w-3 h-3" />
          <span>Export / Download</span>
        </button>
      </div>
    </header>
  );
};
