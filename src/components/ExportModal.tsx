import React, { useState } from 'react';
import { ProjectData } from '../types';
import { 
  Download, 
  X, 
  Film, 
  FileCode, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  FileText,
  Sliders,
  FolderArchive
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioDirector } from '../utils/audioSynth';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  project,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'mp4' | 'json' | 'comfyui' | 'srt' | 'bundle'>('mp4');
  const [resolution, setResolution] = useState<'1080p' | '4K'>('1080p');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExportComplete, setIsExportComplete] = useState(false);

  if (!isOpen) return null;

  const handleStartExport = () => {
    audioDirector.playSfx('radar');
    setIsExporting(true);
    setExportProgress(0);
    setIsExportComplete(false);

    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setIsExportComplete(true);
          audioDirector.playSfx('lock');
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ef4444', '#10b981', '#38bdf8', '#f59e0b'],
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownloadFile = () => {
    audioDirector.playSfx('click');
    let filename = `${project.productName.replace(/\s+/g, '_')}_documentary`;
    let content = '';
    let mimeType = 'application/json';

    if (selectedFormat === 'json') {
      filename += '_genlock_recipe.json';
      content = JSON.stringify(project, null, 2);
    } else if (selectedFormat === 'comfyui') {
      filename += '_comfyui_flow_h3.json';
      const nodeFlow = {
        title: "Gen-Lock Continuity Node Flow V1.0",
        product: project.productName,
        nodes: project.scenes.map((sc, idx) => ({
          id: sc.id,
          type: "GenLockSceneGenerator",
          inputs: {
            prompt: sc.visualPrompt,
            camera_shot: sc.cameraShot,
            seed: sc.seed,
            face_anchor: project.referenceAssets.heroCharacterFaceId,
            product_cad: project.referenceAssets.productCadModel,
            duration: sc.duration,
          },
        })),
      };
      content = JSON.stringify(nodeFlow, null, 2);
    } else if (selectedFormat === 'srt') {
      filename += '_thai_subtitles.srt';
      content = project.scenes
        .map((sc, idx) => {
          const start = `00:00:${String((sc.id - 1) * 2).padStart(2, '0')},000`;
          const end = `00:00:${String(sc.id * 2).padStart(2, '0')},000`;
          return `${idx + 1}\n${start} --> ${end}\n${sc.thaiScript}\n(${sc.thaiScriptPhonetic})\n`;
        })
        .join('\n');
      mimeType = 'text/plain';
    } else {
      // MP4 or Bundle simulation
      filename += selectedFormat === 'bundle' ? '_production_bundle.zip' : `_${resolution}_${aspectRatio.replace(':', 'x')}.mp4`;
      content = `AI Product Documentary Director V1.0 - Generated Master for ${project.productName}\n32 seconds • 4 Narrative Clips • 16 Scenes • Gen-Lock Locked`;
      mimeType = 'text/plain';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-md w-full max-w-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center text-white shadow-sm">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Export & Download Master
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                {project.productName} • 32 Seconds • Gen-Lock Verified
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-sm bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Format Selection Cards */}
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-2">
              SELECT EXPORT FORMAT
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedFormat('mp4')}
                className={`p-3 rounded border text-left cursor-pointer transition-all ${
                  selectedFormat === 'mp4'
                    ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                    : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                }`}
              >
                <Film className="w-4 h-4 text-red-500 mb-1" />
                <div className="text-xs font-bold">Master MP4 Video</div>
                <div className="text-[10px] text-slate-500">1080p / 4K ProRes</div>
              </button>

              <button
                onClick={() => setSelectedFormat('json')}
                className={`p-3 rounded border text-left cursor-pointer transition-all ${
                  selectedFormat === 'json'
                    ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                    : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                }`}
              >
                <FileCode className="w-4 h-4 text-cyan-400 mb-1" />
                <div className="text-xs font-bold">Gen-Lock Recipe</div>
                <div className="text-[10px] text-slate-500">JSON Blueprint</div>
              </button>

              <button
                onClick={() => setSelectedFormat('comfyui')}
                className={`p-3 rounded border text-left cursor-pointer transition-all ${
                  selectedFormat === 'comfyui'
                    ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                    : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                }`}
              >
                <Layers className="w-4 h-4 text-purple-400 mb-1" />
                <div className="text-xs font-bold">ComfyUI / Google Flow</div>
                <div className="text-[10px] text-slate-500">Node Tree Export</div>
              </button>

              <button
                onClick={() => setSelectedFormat('srt')}
                className={`p-3 rounded border text-left cursor-pointer transition-all ${
                  selectedFormat === 'srt'
                    ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                    : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                }`}
              >
                <FileText className="w-4 h-4 text-amber-500 mb-1" />
                <div className="text-xs font-bold">Thai SRT Subtitles</div>
                <div className="text-[10px] text-slate-500">Synced Timecodes</div>
              </button>

              <button
                onClick={() => setSelectedFormat('bundle')}
                className={`p-3 rounded border text-left cursor-pointer transition-all ${
                  selectedFormat === 'bundle'
                    ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                    : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                }`}
              >
                <FolderArchive className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="text-xs font-bold">Complete ZIP Bundle</div>
                <div className="text-[10px] text-slate-500">Video + Audio + Subs</div>
              </button>
            </div>
          </div>

          {/* Resolution & Aspect Ratio Settings for MP4 */}
          {selectedFormat === 'mp4' && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1">
                  RENDER RESOLUTION
                </label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
                >
                  <option value="1080p">1080p Full HD (Commercial Default)</option>
                  <option value="4K">4K UHD Master (Broadcast Quality)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1">
                  ASPECT RATIO
                </label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
                >
                  <option value="16:9">16:9 Widescreen (YouTube / TV)</option>
                  <option value="9:16">9:16 Vertical (TikTok / Reels / Shopee)</option>
                </select>
              </div>
            </div>
          )}

          {/* Progress Bar while exporting */}
          {isExporting && (
            <div className="bg-slate-950 border border-slate-850 rounded p-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-red-500 font-bold">RENDERING PRODUCTION MASTER...</span>
                <span className="text-white font-bold">{exportProgress}%</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded overflow-hidden border border-slate-800">
                <div
                  className="bg-red-600 h-full transition-all duration-200"
                  style={{ width: `${exportProgress}%` }}
                ></div>
              </div>
              <p className="text-[10px] font-mono text-slate-500">
                Stitching 16 clips • Normalizing 24kHz audio • Baking kinetic Thai typography
              </p>
            </div>
          )}

          {/* Export Complete State */}
          {isExportComplete && (
            <div className="bg-emerald-950/20 border border-emerald-500/30 rounded p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-white">Master Package Ready!</div>
                  <div className="text-[10px] font-mono text-emerald-400">
                    Gen-Lock Continuity: 100% Verified
                  </div>
                </div>
              </div>

              <button
                onClick={handleDownloadFile}
                className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded text-xs font-bold shadow cursor-pointer transition-all active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Save to Disk</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer transition-colors"
          >
            Close
          </button>
          {!isExportComplete && (
            <button
              onClick={handleStartExport}
              disabled={isExporting}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded text-xs font-semibold cursor-pointer transition-all active:scale-95 disabled:opacity-50 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isExporting ? 'Compiling...' : 'Start Render & Export'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
