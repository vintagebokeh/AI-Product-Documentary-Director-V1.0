import React, { useState, useEffect, useRef } from 'react';
import { ProjectData, Scene } from '../types';
import { CLIP_BEATS } from '../data/defaultProject';
import { SceneVisualRenderer } from './SceneVisualRenderer';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Smartphone, 
  Tv, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  Sparkles,
  Sliders,
  Crosshair,
  Layers,
  Activity,
  Film
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface CenterStageProps {
  project: ProjectData;
  activeScene: Scene;
  onSelectScene: (sceneId: number) => void;
  onToggleAspectRatio: () => void;
}

export const CenterStage: React.FC<CenterStageProps> = ({
  project,
  activeScene,
  onSelectScene,
  onToggleAspectRatio,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(18); // Default at Scene 10 (0:18)
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showHudOverlay, setShowHudOverlay] = useState(true);
  const [showSafeMargins, setShowSafeMargins] = useState(false);
  const totalDuration = 32; // 32 seconds total across 16 scenes (2s each)

  const timelineContainerRef = useRef<HTMLDivElement>(null);

  // Playback timer loop
  useEffect(() => {
    let timer: any = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTimeSec((prev) => {
          const next = prev + 0.1 * playbackSpeed;
          if (next >= totalDuration) {
            return 0; // Loop back
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, totalDuration]);

  // Sync active scene based on currentTimeSec
  useEffect(() => {
    const currentSceneIndex = Math.min(15, Math.floor(currentTimeSec / 2));
    const targetScene = project.scenes[currentSceneIndex];
    if (targetScene && targetScene.id !== activeScene.id) {
      onSelectScene(targetScene.id);
    }
  }, [currentTimeSec, project.scenes, activeScene.id, onSelectScene]);

  // Active clip based on activeScene
  const activeClip = CLIP_BEATS.find((c) => c.id === activeScene.clipId) || CLIP_BEATS[0];

  // Calculate progress ratio inside active scene (0 to 1)
  const sceneStart = (activeScene.id - 1) * 2;
  const progressInsideScene = Math.max(0, Math.min(1, (currentTimeSec - sceneStart) / 2));

  const togglePlay = () => {
    audioDirector.playSfx('click');
    if (!isPlaying) {
      audioDirector.speakThaiScript(activeScene.thaiScript);
    } else {
      audioDirector.stopSpeaking();
    }
    setIsPlaying(!isPlaying);
  };

  const handleScrub = (sec: number) => {
    setCurrentTimeSec(Math.max(0, Math.min(totalDuration, sec)));
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${mins}:${String(s).padStart(2, '0')}`;
  };

  return (
    <main className="flex-1 bg-slate-900 flex flex-col h-full overflow-hidden">
      {/* 1. Main Video Stage Player Window */}
      <div className="flex-1 bg-slate-950 p-3 sm:p-4 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Player Container */}
        <div
          className={`relative max-h-[50vh] sm:max-h-[56vh] xl:max-h-[62vh] rounded-md overflow-hidden border border-slate-800 shadow-sm bg-black flex items-center justify-center transition-all duration-300 ${
            project.aspectRatio === '16:9'
              ? 'w-full max-w-4xl aspect-video'
              : 'h-full max-h-[56vh] aspect-[9/16]'
          }`}
        >
          <SceneVisualRenderer
            scene={activeScene}
            aspectRatio={project.aspectRatio}
            isPlaying={isPlaying}
            progressRatio={progressInsideScene}
            showHudOverlay={showHudOverlay}
            showSafeMargins={showSafeMargins}
          />
        </div>

        {/* Video Player Floating Control Bar */}
        <div className="w-full max-w-4xl bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded px-3 py-2 mt-2 flex items-center justify-between shadow-sm text-xs font-mono">
          {/* Play/Pause & Timecode */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={togglePlay}
              className="w-8 h-8 rounded bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-sm cursor-pointer transition-all active:scale-95"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>

            <button
              onClick={() => handleScrub(Math.max(0, currentTimeSec - 2))}
              className="p-1.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer border border-slate-800"
              title="Step Back 2s"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleScrub(Math.min(totalDuration, currentTimeSec + 2))}
              className="p-1.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer border border-slate-800"
              title="Step Forward 2s"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <div className="text-slate-300 font-medium tracking-wider">
              <span className="text-white font-semibold">{formatTime(currentTimeSec)}</span>
              <span className="text-slate-600"> / </span>
              <span className="text-slate-400">{formatTime(totalDuration)}</span>
            </div>
          </div>

          {/* Center: Active Clip Tag */}
          <div className="hidden md:flex items-center space-x-2">
            <span
              className="w-1.5 h-1.5 rounded-sm"
              style={{ backgroundColor: activeClip.color }}
            ></span>
            <span className="text-slate-300 font-semibold">{activeClip.name}:</span>
            <span className="text-slate-400 font-normal">{activeClip.title}</span>
          </div>

          {/* Right: Aspect Ratio & Overlays */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* Speed Selector */}
            <button
              onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 1)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 cursor-pointer"
            >
              {playbackSpeed}x
            </button>

            {/* HUD Toggle */}
            <button
              onClick={() => setShowHudOverlay(!showHudOverlay)}
              className={`p-1.5 rounded border cursor-pointer ${
                showHudOverlay
                  ? 'bg-cyan-950/40 text-cyan-300 border-cyan-800'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title="Toggle HUD Overlay"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>

            {/* Safe Margins Toggle */}
            <button
              onClick={() => setShowSafeMargins(!showSafeMargins)}
              className={`p-1.5 rounded border cursor-pointer ${
                showSafeMargins
                  ? 'bg-yellow-950/40 text-yellow-300 border-yellow-800'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title="Toggle Safe Margins (TikTok Guides)"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
            </button>

            {/* Aspect Ratio Toggle (16:9 vs 9:16) */}
            <button
              onClick={() => {
                audioDirector.playSfx('click');
                onToggleAspectRatio();
              }}
              className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 cursor-pointer"
            >
              {project.aspectRatio === '16:9' ? (
                <>
                  <Tv className="w-3.5 h-3.5 text-cyan-400" />
                  <span>16:9</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-red-400" />
                  <span>9:16</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 2. 4 NARRATIVE CLIPS BAR */}
      <div className="bg-slate-900 border-t border-b border-slate-800 px-4 py-2">
        <div className="flex items-center justify-between mb-1 text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-2">
            <Film className="w-3.5 h-3.5 text-red-500" />
            <span className="font-bold text-slate-300 uppercase tracking-wider">
              4-BEAT NARRATIVE STRUCTURE (32 SEC TOTAL)
            </span>
          </div>
          <span className="text-emerald-400 font-semibold">100% SCRIPT SYNCED</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {CLIP_BEATS.map((clip) => {
            const isClipActive = clip.id === activeScene.clipId;
            return (
              <div
                key={clip.id}
                onClick={() => {
                  audioDirector.playSfx('click');
                  const firstSceneId = clip.sceneIds[0];
                  onSelectScene(firstSceneId);
                  setCurrentTimeSec((firstSceneId - 1) * 2);
                }}
                className={`p-2 rounded-sm border transition-all cursor-pointer select-none ${
                  isClipActive
                    ? 'bg-slate-800 border-red-600 shadow-sm'
                    : 'bg-slate-950 border-slate-850 hover:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span
                    className="font-bold flex items-center gap-1"
                    style={{ color: clip.color }}
                  >
                    <span className="w-1.5 h-1.5 bg-current"></span>
                    {clip.name}
                  </span>
                  <span className="text-slate-400">{clip.timeRange}</span>
                </div>
                <div className="text-xs font-bold text-slate-200 truncate">{clip.title}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  Scenes {clip.sceneIds[0]} - {clip.sceneIds[clip.sceneIds.length - 1]} (4 scenes)
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. SCENE TIMELINE (16 Scenes Horizontal Interactive Scroll) */}
      <div className="bg-slate-950 px-4 py-3 flex-1 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between mb-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-2">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-slate-300 uppercase tracking-wider">
              SCENE TIMELINE (16 SCENES • 2s EACH)
            </span>
          </div>
          <span className="text-slate-400">CLICK TO JUMP • DRAG TO SCRUB</span>
        </div>

        {/* Horizontal Scrollable Scene Cards */}
        <div
          ref={timelineContainerRef}
          className="flex space-x-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800 select-none"
        >
          {project.scenes.map((sc) => {
            const isSelected = sc.id === activeScene.id;
            const sceneTime = (sc.id - 1) * 2;
            const isPassedTime = currentTimeSec >= sceneTime;

            return (
              <div
                key={sc.id}
                onClick={() => {
                  audioDirector.playSfx('click');
                  onSelectScene(sc.id);
                  setCurrentTimeSec((sc.id - 1) * 2);
                }}
                className={`min-w-[120px] sm:min-w-[135px] max-w-[135px] rounded border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-red-600 ring-1 ring-red-600/30 shadow-sm'
                    : 'bg-slate-900 border-slate-850 hover:border-slate-800'
                }`}
              >
                {/* Scene Header */}
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className={`font-bold ${isSelected ? 'text-red-400' : 'text-slate-300'}`}>
                    #{String(sc.id).padStart(2, '0')}
                  </span>
                  <span className="text-slate-500">{sc.timeRange}</span>
                </div>

                {/* Mini Visual Thumbnail */}
                <div className="w-full aspect-video rounded-sm overflow-hidden bg-black relative mb-1.5 border border-slate-800">
                  <SceneVisualRenderer
                    scene={sc}
                    aspectRatio="16:9"
                    showHudOverlay={false}
                    isThumbnail={true}
                  />
                  {/* Status Badges on Thumbnail */}
                  <div className="absolute bottom-0.5 right-0.5 flex space-x-0.5">
                    {sc.locked && (
                      <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 text-[8px] font-mono px-1 rounded-sm">
                        LOCKED
                      </span>
                    )}
                  </div>
                </div>

                {/* Scene Title & Subtitle snippet */}
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-slate-200 truncate">{sc.title}</div>
                  <div className="text-[10px] font-thai text-slate-400 truncate">
                    {sc.subtitleText}
                  </div>
                </div>

                {/* Bottom Pass Indicator */}
                <div className="mt-1 pt-1 border-t border-slate-850 flex items-center justify-between text-[9px] font-mono">
                  <span className="text-emerald-400 flex items-center gap-0.5 font-bold">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span>PASS</span>
                  </span>
                  <span className="text-slate-400">{sc.continuityConfidence}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Bottom Production Engine Status Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded px-3 py-2 mt-2 flex flex-wrap items-center justify-between text-[11px] font-mono gap-2">
          <div className="flex items-center space-x-3 sm:space-x-4 flex-wrap">
            <span className="flex items-center space-x-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Storyboard: Complete</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Gen-Lock: 4 Anchors Locked</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Video Generation: Ready</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Voice & Subtitles: Synced</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Compliance: PASS</span>
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-semibold">OVERALL SCORE:</span>
            <span className="bg-red-950/50 text-red-400 border border-red-900/30 px-2 py-0.5 rounded font-bold">
              96 / 100
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};
