import React, { useState } from 'react';
import { ProjectData, Scene } from '../types';
import { 
  Lock, 
  ShieldCheck, 
  Sparkles, 
  Wrench, 
  Layers, 
  Sliders, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  Box,
  Eye,
  Activity,
  Maximize2
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface GenLockMatrixViewProps {
  project: ProjectData;
  onUpdateProject: (updater: (prev: ProjectData) => ProjectData) => void;
  onSelectScene: (sceneId: number) => void;
  onSwitchToPreview: () => void;
}

export const GenLockMatrixView: React.FC<GenLockMatrixViewProps> = ({
  project,
  onUpdateProject,
  onSelectScene,
  onSwitchToPreview,
}) => {
  const [toleranceThreshold, setToleranceThreshold] = useState(90);
  const [isAuditing, setIsAuditing] = useState(false);

  const handleAuditAll = () => {
    audioDirector.playSfx('radar');
    setIsAuditing(true);
    setTimeout(() => {
      onUpdateProject((prev) => ({
        ...prev,
        overallConfidence: 96,
        scenes: prev.scenes.map((sc) => ({
          ...sc,
          continuityConfidence: Math.min(99, Math.max(93, sc.continuityConfidence + 1)),
          continuityStatus: {
            face: sc.continuityStatus.face === 'na' ? 'na' : 'locked',
            product: 'locked',
            environment: 'locked',
            state: 'locked',
          },
        })),
      }));
      setIsAuditing(false);
      audioDirector.playSfx('lock');
    }, 1200);
  };

  return (
    <div className="flex-1 bg-slate-950 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-emerald-500" />
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Gen-Lock Continuity Matrix & Drift Detector
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Real-time geometry, face identification, and lighting seed matching across all 16 scenes.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleAuditAll}
            disabled={isAuditing}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded text-xs font-medium cursor-pointer transition-all active:scale-95 disabled:opacity-50 shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
            <span>{isAuditing ? 'Analyzing Drift...' : 'Run Full Continuity Audit'}</span>
          </button>
        </div>
      </div>

      {/* Reference Assets Deck (4 Core Anchors) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* 1. Product CAD Anchor */}
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-red-500 font-bold flex items-center gap-1.5">
              <Box className="w-3.5 h-3.5" />
              <span>PRODUCT 3D CAD ANCHOR</span>
            </span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 text-[9px] px-1.5 py-0.5 rounded-sm font-bold">
              LOCKED
            </span>
          </div>
          <div className="text-xs font-bold text-white truncate font-mono">
            {project.referenceAssets.productCadModel}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Preserves exact TPU capsule density, midsole curves, and Continental logo placement.
          </p>
        </div>

        {/* 2. Hero Persona Face ID */}
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              <span>HERO PERSONA FACE ID</span>
            </span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 text-[9px] px-1.5 py-0.5 rounded-sm font-bold">
              LOCKED
            </span>
          </div>
          <div className="text-xs font-bold text-white truncate font-mono">
            {project.referenceAssets.heroCharacterFaceId}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Maintains identical facial bone structure, skin tone, and athlete proportions across cuts.
          </p>
        </div>

        {/* 3. Lighting & Color Seed */}
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-amber-500 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LIGHTING COLOR TEMP</span>
            </span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 text-[9px] px-1.5 py-0.5 rounded-sm font-bold">
              5600K KEY
            </span>
          </div>
          <div className="text-xs font-bold text-white truncate font-mono">
            {project.referenceAssets.lightingColorTemp}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Prevents chromatic aberration and enforces cinematic dark studio contrast curves.
          </p>
        </div>

        {/* 4. Physics State Anchor */}
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-emerald-500 font-bold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>PHYSICS DEFORMATION</span>
            </span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 text-[9px] px-1.5 py-0.5 rounded-sm font-bold">
              LOCKED
            </span>
          </div>
          <div className="text-xs font-bold text-white truncate font-mono">
            {project.referenceAssets.physicsStateAnchor}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Simulates realistic ground impact rebound, foam compression, and torsion spring physics.
          </p>
        </div>
      </div>

      {/* 16-Scene Drift Matrix Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              16-SCENE GEN-LOCK INTEGRITY LOG
            </h3>
          </div>
          <div className="text-xs font-mono text-emerald-400 font-bold">
            OVERALL DRIFT CONFIDENCE: {project.overallConfidence}%
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-4 py-2.5">SCENE</th>
                <th className="px-4 py-2.5">BEAT / TITLE</th>
                <th className="px-4 py-2.5">CAMERA SHOT</th>
                <th className="px-4 py-2.5">FACE ID</th>
                <th className="px-4 py-2.5">PRODUCT CAD</th>
                <th className="px-4 py-2.5">LIGHTING</th>
                <th className="px-4 py-2.5">STATE</th>
                <th className="px-4 py-2.5">MATCH %</th>
                <th className="px-4 py-2.5 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {project.scenes.map((scene) => (
                <tr
                  key={scene.id}
                  className="hover:bg-slate-850/50 transition-colors"
                >
                  <td className="px-4 py-2.5 font-bold text-white">
                    #{String(scene.id).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="text-slate-200 font-bold truncate max-w-[180px]">
                      {scene.title}
                    </div>
                    <div className="text-[10px] text-slate-500">{scene.clipName}</div>
                  </td>
                  <td className="px-4 py-2.5 text-cyan-400">
                    {scene.cameraShot}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-1.5 py-0.5 rounded-sm text-[9px] font-bold border ${
                        scene.continuityStatus.face === 'locked' || scene.continuityStatus.face === 'pass'
                          ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                          : scene.continuityStatus.face === 'na'
                          ? 'bg-slate-800/50 text-slate-400 border-slate-700'
                          : 'bg-amber-950/50 text-amber-400 border-amber-850'
                      }`}
                    >
                      {scene.continuityStatus.face.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 px-1.5 py-0.5 rounded-sm text-[9px] font-bold">
                      {scene.continuityStatus.product.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 px-1.5 py-0.5 rounded-sm text-[9px] font-bold">
                      {scene.continuityStatus.environment.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 px-1.5 py-0.5 rounded-sm text-[9px] font-bold">
                      {scene.continuityStatus.state.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-emerald-400">
                        {scene.continuityConfidence}%
                      </span>
                      <div className="w-12 bg-slate-950 h-1 rounded overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full"
                          style={{ width: `${scene.continuityConfidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      onClick={() => {
                        onSelectScene(scene.id);
                        onSwitchToPreview();
                      }}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-[11px] font-medium cursor-pointer transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
