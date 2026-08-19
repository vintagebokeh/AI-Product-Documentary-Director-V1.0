import React, { useState } from 'react';
import { ProjectData, Scene } from '../types';
import { CLIP_BEATS } from '../data/defaultProject';
import { 
  Mic2, 
  Volume2, 
  Play, 
  Pause, 
  Sparkles, 
  Languages, 
  Sliders, 
  FileText, 
  Check, 
  RefreshCw,
  FastForward,
  Headphones
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface ScriptVoiceViewProps {
  project: ProjectData;
  onUpdateProject: (updater: (prev: ProjectData) => ProjectData) => void;
  onSelectScene: (sceneId: number) => void;
  onSwitchToPreview: () => void;
}

export const ScriptVoiceView: React.FC<ScriptVoiceViewProps> = ({
  project,
  onUpdateProject,
  onSelectScene,
  onSwitchToPreview,
}) => {
  const [isPlayingFullTrack, setIsPlayingFullTrack] = useState(false);
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState<number | null>(null);

  const voiceActors = [
    { id: 'kanya', name: 'Kanya (Tech Documentary)', desc: 'Authoritative, polished, crisp Thai cadence' },
    { id: 'arthit', name: 'Arthit (Commercial Hype)', desc: 'High energy, punchy retail delivery' },
    { id: 'narin', name: 'Narin (Deep Storyteller)', desc: 'Cinematic, rich baritone, emotional weight' },
    { id: 'ploy', name: 'Ploy (Modern Brand Voice)', desc: 'Natural, Gen-Z friendly, authentic' },
  ];

  const handlePlaySceneVoice = (scene: Scene) => {
    audioDirector.playSfx('radar');
    setCurrentPlayingIndex(scene.id);
    audioDirector.speakThaiScript(scene.thaiScript, () => {
      setCurrentPlayingIndex(null);
    });
  };

  const handlePlayFullScript = () => {
    if (isPlayingFullTrack) {
      audioDirector.stopSpeaking();
      setIsPlayingFullTrack(false);
      setCurrentPlayingIndex(null);
      return;
    }

    setIsPlayingFullTrack(true);
    let index = 0;

    const playNext = () => {
      if (index >= project.scenes.length) {
        setIsPlayingFullTrack(false);
        setCurrentPlayingIndex(null);
        return;
      }

      const scene = project.scenes[index];
      setCurrentPlayingIndex(scene.id);
      audioDirector.speakThaiScript(scene.thaiScript, () => {
        index++;
        setTimeout(playNext, 200);
      });
    };

    playNext();
  };

  return (
    <div className="flex-1 bg-slate-950 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Mic2 className="w-5 h-5 text-red-500" />
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Thai Voiceover Director & Audio Synthesizer
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Studio-quality Thai narration script breakdown • Character counts • Phonetic loanword guides
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePlayFullScript}
            className={`flex items-center space-x-2 px-4 py-2 rounded text-xs font-medium cursor-pointer transition-all active:scale-95 shadow-sm ${
              isPlayingFullTrack
                ? 'bg-red-700 text-white animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {isPlayingFullTrack ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlayingFullTrack ? 'Stop Audition' : 'Audition Full 32s Narration'}</span>
          </button>
        </div>
      </div>

      {/* Voice Actor & Audio Profile Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Voice Actor Cards */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-md p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Headphones className="w-4 h-4 text-cyan-400" />
              <span>AI THAI VOICE ACTOR MODEL</span>
            </h3>
            <span className="text-[10px] font-mono text-emerald-400">24kHz PCM Synced</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {voiceActors.map((actor) => {
              const isSelected = project.voiceActor.includes(actor.name.split(' ')[0]);
              return (
                <div
                  key={actor.id}
                  onClick={() => {
                    audioDirector.playSfx('click');
                    onUpdateProject((prev) => ({ ...prev, voiceActor: actor.name }));
                  }}
                  className={`p-3 rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-850 border-red-600 shadow-sm'
                      : 'bg-slate-950 border-slate-850 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                    <span>{actor.name}</span>
                    {isSelected && <span className="w-1.5 h-1.5 bg-red-600"></span>}
                  </div>
                  <p className="text-[11px] text-slate-500">{actor.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audio Tuning Sliders */}
        <div className="bg-slate-900 border border-slate-800 rounded-md p-4 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-amber-500" />
            <span>SPEED & PITCH TUNING</span>
          </h3>

          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Pacing / Speed:</span>
                <span className="text-red-500 font-bold">{project.voiceSpeed}x</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.3"
                step="0.05"
                value={project.voiceSpeed}
                onChange={(e) =>
                  onUpdateProject((prev) => ({ ...prev, voiceSpeed: parseFloat(e.target.value) }))
                }
                className="w-full accent-red-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Narration Volume:</span>
                <span className="text-emerald-500 font-bold">{project.voiceVolume}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={project.voiceVolume}
                onChange={(e) =>
                  onUpdateProject((prev) => ({ ...prev, voiceVolume: parseInt(e.target.value) }))
                }
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Music Ducking:</span>
                <span className="text-cyan-400 font-bold">{project.musicVolume}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                value={project.musicVolume}
                onChange={(e) =>
                  onUpdateProject((prev) => ({ ...prev, musicVolume: parseInt(e.target.value) }))
                }
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 16 Scenes Voiceover List */}
      <div className="bg-slate-900 border border-slate-800 rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              16-SCENE THAI SCRIPT & PHONETICS CUES
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500">Total Duration: 32.0s</span>
        </div>

        <div className="divide-y divide-slate-850">
          {project.scenes.map((scene) => {
            const isPlayingThis = currentPlayingIndex === scene.id;

            return (
              <div
                key={scene.id}
                className={`p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                  isPlayingThis ? 'bg-red-950/20' : 'hover:bg-slate-850/40'
                }`}
              >
                {/* Left Info */}
                <div className="flex items-start space-x-3 max-w-xs">
                  <span className="text-xs font-mono font-bold text-red-500 bg-red-950/45 border border-red-900/40 px-2 py-0.5 rounded-sm">
                    #{String(scene.id).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">{scene.title}</h4>
                    <span className="text-[10px] font-mono text-slate-500">
                      {scene.clipName} • {scene.timeRange}
                    </span>
                  </div>
                </div>

                {/* Center Script Text */}
                <div className="flex-1 space-y-1">
                  <p className="text-sm text-slate-200 font-thai leading-relaxed">
                    "{scene.thaiScript}"
                  </p>
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-cyan-500">
                    <Languages className="w-3 h-3" />
                    <span>{scene.thaiScriptPhonetic}</span>
                  </div>
                </div>

                {/* Right Action */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePlaySceneVoice(scene)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition-all ${
                      isPlayingThis
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isPlayingThis ? 'Playing...' : 'Audition'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onSelectScene(scene.id);
                      onSwitchToPreview();
                    }}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-sm text-xs font-medium cursor-pointer transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
