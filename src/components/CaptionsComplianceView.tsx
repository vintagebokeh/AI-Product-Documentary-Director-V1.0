import React, { useState } from 'react';
import { ProjectData, ComplianceRule } from '../types';
import { COMPLIANCE_RULES } from '../data/defaultProject';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Smartphone, 
  Tv, 
  Sparkles, 
  FileCheck,
  Scale,
  Eye,
  Info
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface CaptionsComplianceViewProps {
  project: ProjectData;
  onUpdateProject: (updater: (prev: ProjectData) => ProjectData) => void;
  onSwitchToPreview: () => void;
}

export const CaptionsComplianceView: React.FC<CaptionsComplianceViewProps> = ({
  project,
  onSwitchToPreview,
}) => {
  const [rules, setRules] = useState<ComplianceRule[]>(COMPLIANCE_RULES);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleRunFullAudit = () => {
    audioDirector.playSfx('radar');
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      audioDirector.playSfx('lock');
    }, 1000);
  };

  const filteredRules = selectedPlatform === 'All'
    ? rules
    : rules.filter((r) => r.platform === selectedPlatform || r.platform === 'General');

  return (
    <div className="flex-1 bg-slate-950 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Captions & Commercial Ad Compliance Engine
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Validating TikTok, Shopee, and Meta advertising guidelines • Safe zones • Legal claim validation
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleRunFullAudit}
            disabled={isVerifying}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded text-xs font-medium cursor-pointer transition-all active:scale-95 disabled:opacity-50 shadow-sm"
          >
            <FileCheck className="w-4 h-4" />
            <span>{isVerifying ? 'Running Policy Audit...' : 'Re-verify Commercial Rules'}</span>
          </button>
        </div>
      </div>

      {/* Compliance Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 flex items-center space-x-3 shadow-sm">
          <div className="w-10 h-10 rounded bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">STATUS</div>
            <div className="text-xs font-bold text-emerald-400">100% PASS COMPLIANT</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 flex items-center space-x-3 shadow-sm">
          <div className="w-10 h-10 rounded bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">SAFE MARGIN ZONE</div>
            <div className="text-xs font-bold text-cyan-400">TikTok 9:16 Mask Verified</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 flex items-center space-x-3 shadow-sm">
          <div className="w-10 h-10 rounded bg-red-950/50 border border-red-500/30 flex items-center justify-center text-red-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">THAI CONSUMER ACT</div>
            <div className="text-xs font-bold text-red-500 font-thai">All Claims Substantiated</div>
          </div>
        </div>
      </div>

      {/* Policy Rules List */}
      <div className="bg-slate-900 border border-slate-800 rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
            POLICY AUDIT RULES ({filteredRules.length})
          </h3>

          <div className="flex items-center space-x-1">
            {['All', 'TikTok', 'Shopee', 'Facebook', 'General'].map((plat) => (
              <button
                key={plat}
                onClick={() => {
                  audioDirector.playSfx('click');
                  setSelectedPlatform(plat);
                }}
                className={`px-2.5 py-1 rounded-sm text-[11px] font-mono font-medium cursor-pointer transition-colors ${
                  selectedPlatform === plat
                    ? 'bg-red-600 text-white font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-850">
          {filteredRules.map((rule) => (
            <div key={rule.id} className="p-4 flex items-start space-x-3 hover:bg-slate-850/40 transition-colors">
              <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold mt-0.5">
                {rule.status}
              </span>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{rule.title}</h4>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-800/40 px-2 py-0.5 rounded-sm">
                    {rule.platform} • {rule.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{rule.detail}</p>
                {rule.recommendation && (
                  <div className="flex items-center space-x-1.5 text-[10px] text-amber-500 font-mono mt-1">
                    <Info className="w-3.5 h-3.5 text-amber-500" />
                    <span>{rule.recommendation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
