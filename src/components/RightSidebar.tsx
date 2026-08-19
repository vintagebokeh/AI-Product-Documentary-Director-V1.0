import React, { useState } from 'react';
import { Scene, SubtitleStyle } from '../types';
import { SceneVisualRenderer } from './SceneVisualRenderer';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  RefreshCw, 
  Volume2, 
  VolumeX, 
  Lock, 
  Unlock, 
  Save, 
  Camera, 
  Type, 
  Mic, 
  ShieldCheck, 
  Check, 
  AlertTriangle,
  Play,
  RotateCcw,
  Languages,
  Eye
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface RightSidebarProps {
  scene: Scene;
  totalScenes: number;
  onUpdateScene: (updatedScene: Scene) => void;
  onNextScene: () => void;
  onPrevScene: () => void;
  onSelectScene: (sceneId: number) => void;
  aspectRatio: '16:9' | '9:16';
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  scene,
  totalScenes,
  onUpdateScene,
  onNextScene,
  onPrevScene,
  aspectRatio,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRegeneratingVisual, setIsRegeneratingVisual] = useState(false);
  const [isRegeneratingVoice, setIsRegeneratingVoice] = useState(false);
  const [isSavedFeedback, setIsSavedFeedback] = useState(false);

  const cameraShotOptions = [
    'Macro Probe 24mm',
    'Low-Angle Tracking Dolly',
    'Orbit 360 Cinematic',
    'Ground-Level Ultra Low 14mm',
    'Medium Close-Up 50mm',
    'Nanoscale Micro Dive',
    'Portrait Telephoto 85mm',
    'Ultra-Wide 16mm Landscape',
    'Direct Profile 45° Commercial',
    'Static Brand Lockup',
  ];

  const cameraMovementOptions = [
    'Slow Push-In 1.2x',
    'Dynamic Pan Right',
    'Orbit Rotation 45°',
    'Speed Ramp Tracking',
    'Locked-Off Precision',
    'Side Pan 0.8x',
    'Tracking Dolly 25 km/h',
    'Handheld Steadycam Orbit',
    'Continuous Orbital 1.0x',
    'Static Locked-Off',
  ];

  const subtitleStyles: { id: SubtitleStyle; label: string }[] = [
    { id: 'kinetic-bold', label: 'Kinetic Bold Red' },
    { id: 'cinematic-glow', label: 'Cinematic Amber Glow' },
    { id: 'karaoke-highlight', label: 'Karaoke Cyan Highlighting' },
    { id: 'minimal-bottom', label: 'Minimal Studio Bottom' },
  ];

  const handlePreviewVoice = () => {
    audioDirector.playSfx('radar');
    setIsPlayingAudio(true);
    audioDirector.speakThaiScript(scene.thaiScript, () => {
      setIsPlayingAudio(false);
    });
  };

  const handleRegenerateImage = () => {
    audioDirector.playSfx('generate');
    setIsRegeneratingVisual(true);
    setTimeout(() => {
      onUpdateScene({
        ...scene,
        seed: Math.floor(Math.random() * 90000) + 10000,
        continuityConfidence: Math.min(99, Math.max(92, scene.continuityConfidence + 1)),
      });
      setIsRegeneratingVisual(false);
    }, 1000);
  };

  const handleRegenerateVoice = () => {
    audioDirector.playSfx('generate');
    setIsRegeneratingVoice(true);
    setTimeout(() => {
      setIsRegeneratingVoice(false);
      handlePreviewVoice();
    }, 800);
  };

  const handleSaveScene = () => {
    audioDirector.playSfx('lock');
    setIsSavedFeedback(true);
    setTimeout(() => setIsSavedFeedback(false), 1500);
  };

  const handleToggleLock = () => {
    audioDirector.playSfx('lock');
    onUpdateScene({
      ...scene,
      locked: !scene.locked,
    });
  };  return (
    <aside className="w-84 lg:w-92 xl:w-96 bg-slate-950 border-l border-slate-800 flex flex-col h-full overflow-y-auto p-4 space-y-4">
      {/* 1. Active Scene Header with Navigation */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-red-600"></span>
            <div>
              <h2 className="text-xs font-bold text-slate-300 font-mono uppercase">
                SCENE {String(scene.id).padStart(2, '0')} OF {totalScenes}
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">
                {scene.clipName} • {scene.duration}s (1080p)
              </p>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => {
                audioDirector.playSfx('click');
                onPrevScene();
              }}
              className="p-1.5 rounded-sm bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors"
              title="Previous Scene"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                audioDirector.playSfx('click');
                onNextScene();
              }}
              className="p-1.5 rounded-sm bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors"
              title="Next Scene"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Visual Controls & Thumbnail */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-slate-300">
            <Camera className="w-3.5 h-3.5 text-cyan-400" />
            <span>VISUAL SPEC & ANCHOR</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-1.5 py-0.5 rounded-sm font-semibold">
            SEED #{scene.seed}
          </span>
        </div>

        {/* Thumbnail Preview Window */}
        <div className="relative rounded overflow-hidden border border-slate-800 bg-black aspect-video group">
          <SceneVisualRenderer
            scene={scene}
            aspectRatio={aspectRatio}
            showHudOverlay={false}
            isThumbnail={true}
          />
          <div className="absolute top-2 left-2 bg-black/80 text-[9px] font-mono text-white px-1.5 py-0.5 rounded-sm border border-slate-800">
            {scene.cameraShot}
          </div>
          {isRegeneratingVisual && (
            <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center space-y-1 text-cyan-300 text-xs font-mono">
              <RefreshCw className="w-5 h-5 animate-spin text-cyan-400" />
              <span>Synthesizing Frame...</span>
            </div>
          )}
        </div>

        {/* Regenerate Visual Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleRegenerateImage}
            disabled={isRegeneratingVisual}
            className="flex items-center justify-center space-x-1.5 bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800 py-1.5 px-2 rounded text-[11px] font-medium cursor-pointer transition-colors"
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Regenerate Image</span>
          </button>
          <button
            onClick={handleRegenerateImage}
            disabled={isRegeneratingVisual}
            className="flex items-center justify-center space-x-1.5 bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800 py-1.5 px-2 rounded text-[11px] font-medium cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3 h-3 text-cyan-400" />
            <span>Regenerate Clip</span>
          </button>
        </div>

        {/* Camera / Shot Specs */}
        <div className="space-y-2 pt-1">
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              CAMERA / SHOT TYPE
            </label>
            <select
              value={scene.cameraShot}
              onChange={(e) => onUpdateScene({ ...scene, cameraShot: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-white font-medium focus:outline-none focus:border-red-600 cursor-pointer"
            >
              {cameraShotOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              CAMERA MOVEMENT / SPEED
            </label>
            <select
              value={scene.cameraMovement}
              onChange={(e) => onUpdateScene({ ...scene, cameraMovement: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 font-medium focus:outline-none focus:border-red-600 cursor-pointer"
            >
              {cameraMovementOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Keep Face & Product Toggle */}
          <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-850 mt-1">
            <span className="text-[11px] font-mono text-slate-300">Keep Face & Product</span>
            <button
              onClick={() =>
                onUpdateScene({
                  ...scene,
                  keepFaceAndProduct: !scene.keepFaceAndProduct,
                })
              }
              className={`px-1.5 py-0.5 rounded-sm text-[10px] font-mono font-bold cursor-pointer transition-colors border ${
                scene.keepFaceAndProduct
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {scene.keepFaceAndProduct ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>
        </div>
      </div>

      {/* 3. SCRIPT (THAI VOICE OVER) */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-slate-300">
            <Mic className="w-3.5 h-3.5 text-red-500" />
            <span>SCRIPT (THAI VOICE OVER)</span>
          </div>
          <span
            className={`text-[10px] font-mono font-bold ${
              scene.thaiScript.length > 80 ? 'text-amber-500' : 'text-slate-500'
            }`}
          >
            {scene.thaiScript.length}/100 chars
          </span>
        </div>

        {/* Editable Thai Voiceover */}
        <textarea
          rows={3}
          value={scene.thaiScript}
          onChange={(e) => onUpdateScene({ ...scene, thaiScript: e.target.value })}
          className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-2 text-xs text-white font-thai focus:outline-none focus:border-red-600 resize-none leading-relaxed transition-colors"
          placeholder="พิมพ์บทบรรยายภาษาไทย..."
        />

        {/* Pronunciation Transliteration Helper */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 mb-1 flex items-center gap-1">
            <Languages className="w-3 h-3 text-cyan-400" />
            <span>PRONUNCIATION / PHONETIC GUIDE</span>
          </label>
          <input
            type="text"
            value={scene.thaiScriptPhonetic}
            onChange={(e) => onUpdateScene({ ...scene, thaiScriptPhonetic: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-cyan-300 font-thai focus:outline-none focus:border-cyan-600 transition-colors"
            placeholder="เช่น BOOST (บูสท์)..."
          />
        </div>
      </div>

      {/* 4. SUBTITLE (ON-SCREEN TEXT) */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-slate-300">
            <Type className="w-3.5 h-3.5 text-amber-500" />
            <span>SUBTITLE (ON-SCREEN TEXT)</span>
          </div>
          <span
            className={`text-[10px] font-mono font-bold ${
              scene.subtitleText.length > 35 ? 'text-amber-500' : 'text-slate-500'
            }`}
          >
            {scene.subtitleText.length}/40 chars
          </span>
        </div>

        <input
          type="text"
          value={scene.subtitleText}
          onChange={(e) => onUpdateScene({ ...scene, subtitleText: e.target.value })}
          className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-amber-200 font-thai font-medium focus:outline-none focus:border-amber-600 transition-colors"
        />

        {/* Subtitle Style Selector */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 mb-1">
            TYPOGRAPHY STYLE
          </label>
          <select
            value={scene.subtitleStyle}
            onChange={(e) =>
              onUpdateScene({ ...scene, subtitleStyle: e.target.value as SubtitleStyle })
            }
            className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-600 cursor-pointer"
          >
            {subtitleStyles.map((st) => (
              <option key={st.id} value={st.id}>
                {st.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 5. VOICE & AUDIO CONTROLS */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-slate-300">
            <Volume2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>VOICE & AUDIO</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400">SYNCED 24kHz</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Preview Voice Button */}
          <button
            onClick={handlePreviewVoice}
            className={`flex items-center justify-center space-x-1.5 py-1.5 px-2 rounded text-xs font-medium border cursor-pointer transition-all ${
              isPlayingAudio
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500 animate-pulse'
                : 'bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-400 border-emerald-800'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isPlayingAudio ? 'Speaking...' : 'Preview Voice'}</span>
          </button>

          {/* Regenerate Voice */}
          <button
            onClick={handleRegenerateVoice}
            disabled={isRegeneratingVoice}
            className="flex items-center justify-center space-x-1.5 bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800 py-1.5 px-2 rounded text-xs font-medium cursor-pointer transition-colors"
          >
            <RefreshCw className={`w-3 h-3 text-slate-500 ${isRegeneratingVoice ? 'animate-spin' : ''}`} />
            <span>Re-sync Audio</span>
          </button>
        </div>
      </div>

      {/* 6. CONTINUITY CHECK (REAL-TIME PASS / FAIL) */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>CONTINUITY CHECK</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-1.5 py-0.5 rounded-sm font-bold">
            {scene.continuityConfidence}% MATCH
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center justify-between">
            <span className="text-slate-400">Face ID:</span>
            <span
              className={`font-bold px-1 py-0.2 rounded-sm text-[9px] border ${
                scene.continuityStatus.face === 'locked' || scene.continuityStatus.face === 'pass'
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : scene.continuityStatus.face === 'na'
                  ? 'bg-slate-800/50 text-slate-400 border-slate-700'
                  : 'bg-amber-950/50 text-amber-400 border-amber-800'
              }`}
            >
              {scene.continuityStatus.face.toUpperCase()}
            </span>
          </div>

          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center justify-between">
            <span className="text-slate-400">Product:</span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 font-bold px-1 py-0.2 rounded-sm text-[9px]">
              {scene.continuityStatus.product.toUpperCase()}
            </span>
          </div>

          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center justify-between">
            <span className="text-slate-400">Environment:</span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 font-bold px-1 py-0.2 rounded-sm text-[9px]">
              {scene.continuityStatus.environment.toUpperCase()}
            </span>
          </div>

          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center justify-between">
            <span className="text-slate-400">State:</span>
            <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800 font-bold px-1 py-0.2 rounded-sm text-[9px]">
              {scene.continuityStatus.state.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* 7. Footer Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-1 pb-4">
        <button
          onClick={handleToggleLock}
          className={`flex items-center justify-center space-x-1.5 py-2 px-3 rounded text-xs font-medium border cursor-pointer transition-all active:scale-98 ${
            scene.locked
              ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
          }`}
        >
          {scene.locked ? <Lock className="w-3.5 h-3.5 text-emerald-400" /> : <Unlock className="w-3.5 h-3.5 text-slate-400" />}
          <span>{scene.locked ? 'Locked Scene' : 'Lock Scene'}</span>
        </button>

        <button
          onClick={handleSaveScene}
          className={`flex items-center justify-center space-x-1.5 py-2 px-3 rounded text-xs font-medium cursor-pointer transition-all active:scale-98 ${
            isSavedFeedback
              ? 'bg-emerald-600 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
          }`}
        >
          {isSavedFeedback ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
          <span>{isSavedFeedback ? 'Saved ✓' : 'Save Scene'}</span>
        </button>
      </div>
    </aside>
  );
};
