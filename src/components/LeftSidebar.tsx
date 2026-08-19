import React, { useState } from 'react';
import { ProjectData, DocumentaryAngle, SubjectType, TargetPlatform } from '../types';
import { 
  Lock, 
  Unlock, 
  RotateCcw, 
  Wrench, 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  FileText, 
  Tv, 
  Eye, 
  ShieldCheck, 
  Zap, 
  ChevronDown, 
  Settings2,
  Box,
  Flame
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface LeftSidebarProps {
  project: ProjectData;
  onUpdateProject: (updater: (prev: ProjectData) => ProjectData) => void;
  onRegenerateAll: () => void;
  onSmartAutoRepair: () => void;
  onAuditContinuity: () => void;
  isRepairing?: boolean;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  project,
  onUpdateProject,
  onRegenerateAll,
  onSmartAutoRepair,
  onAuditContinuity,
  isRepairing = false,
}) => {
  const [isAngleDropdownOpen, setIsAngleDropdownOpen] = useState(false);

  const docAngles: DocumentaryAngle[] = [
    'Behind the Tech',
    'Founder Origin',
    'Lab Stress Test',
    'Street Performance',
    'Sensory Cinematic',
  ];

  const subjectTypes: SubjectType[] = [
    'Physical Product',
    'Wearable Tech',
    'App / Digital',
    'Automotive',
    'Beverage / CPG',
  ];

  const platforms: TargetPlatform[] = ['TikTok', 'Shopee', 'Facebook', 'Instagram Reels', 'YouTube Shorts'];

  const togglePlatform = (p: TargetPlatform) => {
    audioDirector.playSfx('click');
    onUpdateProject((prev) => {
      const exists = prev.targetPlatforms.includes(p);
      return {
        ...prev,
        targetPlatforms: exists
          ? prev.targetPlatforms.filter((item) => item !== p)
          : [...prev.targetPlatforms, p],
      };
    });
  };

  const toggleLock = (key: keyof ProjectData['continuityLocks']) => {
    audioDirector.playSfx('lock');
    onUpdateProject((prev) => ({
      ...prev,
      continuityLocks: {
        ...prev.continuityLocks,
        [key]: !prev.continuityLocks[key],
      },
    }));
  };

  return (
    <aside className="w-80 lg:w-84 xl:w-92 bg-slate-950 border-r border-slate-800 flex flex-col h-full overflow-y-auto p-4 space-y-4">
      {/* 1. PROJECT INPUT Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 shadow-sm">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-red-600"></div>
            <h2 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono">
              PROJECT INPUT
            </h2>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-1.5 py-0.5 rounded-sm">
            ID: {project.id.slice(0, 10)}
          </span>
        </div>

        <div className="space-y-3">
          {/* Product Name */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              PRODUCT NAME
            </label>
            <input
              type="text"
              value={project.productName}
              onChange={(e) =>
                onUpdateProject((prev) => ({ ...prev, productName: e.target.value }))
              }
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white font-medium focus:outline-none focus:border-red-600 transition-colors"
              placeholder="e.g. Adidas Ultraboost Light"
            />
          </div>

          {/* Core Story / Emotion (Thai) */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1 flex justify-between">
              <span>CORE STORY / EMOTION (THAI)</span>
              <span className="text-slate-500 font-thai text-[9px]">ภาษาไทย</span>
            </label>
            <textarea
              rows={2}
              value={project.coreStory}
              onChange={(e) =>
                onUpdateProject((prev) => ({ ...prev, coreStory: e.target.value }))
              }
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-thai focus:outline-none focus:border-red-600 resize-none leading-relaxed transition-colors"
              placeholder="ความเบาสบายที่พร้อมไปกับคุณทุกที่..."
            />
          </div>

          {/* Documentary Angle */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              DOCUMENTARY ANGLE
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsAngleDropdownOpen(!isAngleDropdownOpen)}
                className="w-full flex items-center justify-between bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-medium hover:border-slate-700 cursor-pointer transition-colors"
              >
                <span className="flex items-center space-x-2">
                  <Flame className="w-3.5 h-3.5 text-red-500" />
                  <span>{project.docAngle}</span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {isAngleDropdownOpen && (
                <div className="absolute top-full left-0 w-full mt-1 bg-slate-900 border border-slate-800 rounded shadow-xl z-25 overflow-hidden py-1">
                  {docAngles.map((angle) => (
                    <button
                      key={angle}
                      type="button"
                      onClick={() => {
                        audioDirector.playSfx('click');
                        onUpdateProject((prev) => ({ ...prev, docAngle: angle }));
                        setIsAngleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between cursor-pointer ${
                        project.docAngle === angle
                          ? 'bg-red-950 text-red-400 font-medium'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{angle}</span>
                      {project.docAngle === angle && <CheckCircle2 className="w-3 h-3 text-red-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Subject Type */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              SUBJECT TYPE
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {subjectTypes.slice(0, 4).map((type) => {
                const isSelected = project.subjectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      audioDirector.playSfx('click');
                      onUpdateProject((prev) => ({ ...prev, subjectType: type }));
                    }}
                    className={`px-2 py-1 rounded-sm text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                      isSelected
                        ? 'bg-red-950/60 text-red-300 border-red-800 font-medium'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Platforms */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1.5">
              TARGET PLATFORMS
            </label>
            <div className="flex flex-wrap gap-1.5">
              {platforms.map((plat) => {
                const isChecked = project.targetPlatforms.includes(plat);
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => togglePlatform(plat)}
                    className={`px-2 py-0.5 rounded-sm text-[10px] font-medium border transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800'
                        : 'bg-slate-950 text-slate-500 border-slate-850 hover:text-slate-400'
                    }`}
                  >
                    {isChecked ? '✓ ' : '+ '}
                    {plat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. GEN-LOCK SUMMARY Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 shadow-sm">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 mb-3">
          <div className="flex items-center space-x-2">
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <h2 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono">
              GEN-LOCK SUMMARY
            </h2>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-1.5 py-0.5 rounded-sm font-bold">
            {project.overallConfidence}%
          </span>
        </div>

        {/* Confidence Progress Bar */}
        <div className="mb-3.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>CONTINUITY CONFIDENCE SCORE</span>
            <span className="text-emerald-400 font-bold">{project.overallConfidence}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-sm h-2 overflow-hidden border border-slate-850">
            <div
              className="bg-emerald-500 h-full rounded-sm transition-all duration-500"
              style={{ width: `${project.overallConfidence}%` }}
            ></div>
          </div>
        </div>

        {/* 4 Lock Status Controls */}
        <div className="space-y-2">
          {/* Face Lock */}
          <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-850">
            <div className="flex items-center space-x-2">
              <span className={`w-1.5 h-1.5 ${project.continuityLocks.faceLock ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
              <span className="text-xs font-mono text-slate-300">Face Lock (#9941)</span>
            </div>
            <button
              onClick={() => toggleLock('faceLock')}
              className={`px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold cursor-pointer transition-colors border ${
                project.continuityLocks.faceLock
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {project.continuityLocks.faceLock ? 'LOCKED' : 'UNLOCKED'}
            </button>
          </div>

          {/* Product Lock */}
          <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-850">
            <div className="flex items-center space-x-2">
              <span className={`w-1.5 h-1.5 ${project.continuityLocks.productLock ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
              <span className="text-xs font-mono text-slate-300">Product (CAD Anchor)</span>
            </div>
            <button
              onClick={() => toggleLock('productLock')}
              className={`px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold cursor-pointer transition-colors border ${
                project.continuityLocks.productLock
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {project.continuityLocks.productLock ? 'LOCKED' : 'UNLOCKED'}
            </button>
          </div>

          {/* Environment Lock */}
          <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-850">
            <div className="flex items-center space-x-2">
              <span className={`w-1.5 h-1.5 ${project.continuityLocks.environmentLock ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
              <span className="text-xs font-mono text-slate-300">Env Lock (5600K Key)</span>
            </div>
            <button
              onClick={() => toggleLock('environmentLock')}
              className={`px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold cursor-pointer transition-colors border ${
                project.continuityLocks.environmentLock
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {project.continuityLocks.environmentLock ? 'LOCKED' : 'UNLOCKED'}
            </button>
          </div>

          {/* State Continuity */}
          <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-850">
            <div className="flex items-center space-x-2">
              <span className={`w-1.5 h-1.5 ${project.continuityLocks.stateContinuity ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
              <span className="text-xs font-mono text-slate-300">Physics Continuity</span>
            </div>
            <button
              onClick={() => toggleLock('stateContinuity')}
              className={`px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold cursor-pointer transition-colors border ${
                project.continuityLocks.stateContinuity
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {project.continuityLocks.stateContinuity ? 'LOCKED' : 'UNLOCKED'}
            </button>
          </div>
        </div>
      </div>

      {/* 3. QUICK ACTIONS */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2 shadow-sm">
        <div className="flex items-center space-x-2 mb-2">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">
            QUICK ACTIONS
          </h3>
        </div>

        {/* Smart Auto Repair */}
        <button
          onClick={onSmartAutoRepair}
          disabled={isRepairing}
          className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-2 px-3 rounded text-xs font-medium cursor-pointer transition-all active:scale-98"
        >
          <Wrench className={`w-3.5 h-3.5 ${isRepairing ? 'animate-spin' : ''}`} />
          <span>{isRepairing ? 'Repairing Gen-Lock...' : 'Smart Auto Repair (Gen-Lock)'}</span>
        </button>

        {/* AI Continuity Audit */}
        <button
          onClick={onAuditContinuity}
          className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 py-1.5 px-3 rounded text-xs font-medium cursor-pointer transition-all active:scale-98"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI Continuity Audit (16 Scenes)</span>
        </button>

        {/* Regenerate All Clips */}
        <button
          onClick={onRegenerateAll}
          className="w-full flex items-center justify-center space-x-2 bg-red-950/30 hover:bg-red-900/30 text-red-300 border border-red-900/30 py-1.5 px-3 rounded text-xs font-medium cursor-pointer transition-all active:scale-98"
        >
          <RotateCcw className="w-3.5 h-3.5 text-red-500" />
          <span>Regenerate All 4 Clips</span>
        </button>
      </div>
    </aside>
  );
};
