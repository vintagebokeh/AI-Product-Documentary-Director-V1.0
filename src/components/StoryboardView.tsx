import React from 'react';
import { ProjectData, Scene } from '../types';
import { CLIP_BEATS } from '../data/defaultProject';
import { SceneVisualRenderer } from './SceneVisualRenderer';
import { 
  Layers, 
  Camera, 
  Mic2, 
  Sparkles, 
  Lock, 
  Copy, 
  Check, 
  Languages, 
  Film,
  Maximize2
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface StoryboardViewProps {
  project: ProjectData;
  onSelectScene: (sceneId: number) => void;
  onSwitchToPreview: () => void;
}

export const StoryboardView: React.FC<StoryboardViewProps> = ({
  project,
  onSelectScene,
  onSwitchToPreview,
}) => {
  const [copiedId, setCopiedId] = React.useState<number | null>(null);

  const copyPrompt = (scene: Scene) => {
    navigator.clipboard.writeText(scene.visualPrompt);
    setCopiedId(scene.id);
    audioDirector.playSfx('click');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 bg-slate-950 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-red-500" />
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Master Storyboard & Beat Breakdown
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Complete 16-Scene Commercial Narrative • 4 Narrative Beats • 32 Seconds • 1080p 24FPS
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onSwitchToPreview}
            className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded text-xs font-medium cursor-pointer transition-all active:scale-95 shadow-sm"
          >
            <Film className="w-4 h-4" />
            <span>Launch Video Player</span>
          </button>
        </div>
      </div>

      {/* 4 Beat Groups with 4 Scenes Each */}
      {CLIP_BEATS.map((clip) => {
        const clipScenes = project.scenes.filter((sc) => sc.clipId === clip.id);

        return (
          <section key={clip.id} className="space-y-3">
            {/* Beat Header */}
            <div className="flex items-center justify-between bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-md">
              <div className="flex items-center space-x-3">
                <span
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ backgroundColor: clip.color }}
                ></span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white font-mono flex items-center gap-2">
                    <span style={{ color: clip.color }}>{clip.name}:</span>
                    <span>{clip.title}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans">{clip.description}</p>
                </div>
              </div>

              <div className="text-right text-[11px] font-mono text-slate-400">
                <span className="bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-sm">
                  {clip.timeRange} (8 sec)
                </span>
              </div>
            </div>

            {/* 4 Scene Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {clipScenes.map((scene) => (
                <div
                  key={scene.id}
                  className="bg-slate-900 border border-slate-800 rounded overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all shadow-sm group"
                >
                  {/* Thumbnail Stage */}
                  <div
                    onClick={() => {
                      onSelectScene(scene.id);
                      onSwitchToPreview();
                    }}
                    className="relative aspect-video bg-black cursor-pointer overflow-hidden border-b border-slate-800"
                  >
                    <SceneVisualRenderer
                      scene={scene}
                      aspectRatio="16:9"
                      showHudOverlay={false}
                      isThumbnail={true}
                    />
                    <div className="absolute top-2 left-2 bg-black/80 text-[10px] font-mono font-bold text-white px-2 py-0.5 rounded-sm border border-slate-800">
                      SCENE #{String(scene.id).padStart(2, '0')}
                    </div>
                    <div className="absolute top-2 right-2 bg-emerald-950/90 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      <span>{scene.continuityConfidence}%</span>
                    </div>

                    <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-black/95 text-white text-xs font-mono px-2.5 py-1 rounded border border-slate-700 flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" /> Edit in Studio
                      </span>
                    </div>
                  </div>

                  {/* Scene Specs & Script Body */}
                  <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white mb-1">{scene.title}</h4>
                      <div className="flex items-center space-x-1.5 text-[10px] font-mono text-cyan-400 mb-2">
                        <Camera className="w-3 h-3" />
                        <span>{scene.cameraShot} • {scene.cameraMovement}</span>
                      </div>

                      {/* Thai Voiceover Script */}
                      <div className="bg-slate-950 p-2 rounded border border-slate-850 mb-2">
                        <div className="text-[9px] font-mono text-slate-500 mb-0.5 flex items-center justify-between">
                          <span>VOICEOVER (THAI)</span>
                          <span className="text-red-500 font-bold">2.0s</span>
                        </div>
                        <p className="text-xs text-slate-300 font-thai leading-snug">
                          {scene.thaiScript}
                        </p>
                      </div>

                      {/* Subtitle Badge */}
                      <div className="text-[10px] font-thai text-amber-300 bg-amber-950/20 border border-amber-900/20 px-2 py-1 rounded-sm">
                        <span className="font-mono text-amber-500 text-[9px] mr-1">CAPTION:</span>
                        {scene.subtitleText}
                      </div>
                    </div>

                    {/* Bottom Prompt Copier */}
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-slate-500 truncate max-w-[150px]">
                        Seed: #{scene.seed}
                      </span>
                      <button
                        onClick={() => copyPrompt(scene)}
                        className="flex items-center space-x-1 text-[10px] font-mono text-slate-300 hover:text-white bg-slate-950 hover:bg-slate-850 border border-slate-800 px-2 py-1 rounded-sm cursor-pointer transition-colors"
                      >
                        {copiedId === scene.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-400" />
                            <span>Copy Prompt</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
