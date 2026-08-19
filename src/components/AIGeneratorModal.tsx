import React, { useState } from 'react';
import { ProjectData, DocumentaryAngle, SubjectType } from '../types';
import { PRODUCT_PRESETS, ProductPreset } from '../data/presets';
import { DEFAULT_PROJECT } from '../data/defaultProject';
import { 
  Sparkles, 
  X, 
  RefreshCw, 
  CheckCircle2, 
  Flame, 
  Layers, 
  Cpu,
  Footprints,
  Headphones,
  Wind,
  Coffee,
  Glasses
} from 'lucide-react';
import { audioDirector } from '../utils/audioSynth';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyGeneratedProject: (newProject: ProjectData) => void;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyGeneratedProject,
}) => {
  const [productName, setProductName] = useState('Adidas Ultraboost Light');
  const [category, setCategory] = useState('Footwear & Athletic Tech');
  const [angle, setAngle] = useState<DocumentaryAngle>('Behind the Tech');
  const [coreEmotion, setCoreEmotion] = useState('ความเบาสบายที่พร้อมไปกับคุณทุกที่ ปลดล็อคพลังขับเคลื่อนในทุกจังหวะก้าว');
  const [targetAudience, setTargetAudience] = useState('Urban runners, tech enthusiasts, and lifestyle sneakerheads in Thailand');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  if (!isOpen) return null;

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints': return <Footprints className="w-4 h-4" />;
      case 'Headphones': return <Headphones className="w-4 h-4" />;
      case 'Wind': return <Wind className="w-4 h-4" />;
      case 'Coffee': return <Coffee className="w-4 h-4" />;
      case 'Glasses': return <Glasses className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const handleSelectPreset = (preset: ProductPreset) => {
    audioDirector.playSfx('click');
    setProductName(preset.name);
    setCategory(preset.category);
    setAngle(preset.angle);
    setCoreEmotion(preset.coreStory);
  };

  const handleGenerate = async () => {
    audioDirector.playSfx('generate');
    setIsGenerating(true);
    setGenerationStep(1);

    const stepInterval = setInterval(() => {
      setGenerationStep((prev) => (prev < 4 ? prev + 1 : prev));
    }, 600);

    try {
      const res = await fetch('/api/ai/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName,
          productCategory: category,
          documentaryAngle: angle,
          coreEmotion,
          targetAudience,
        }),
      });

      const json = await res.json();
      clearInterval(stepInterval);

      if (json.success && json.data && json.data.scenes && json.data.scenes.length === 16) {
        const fullProject: ProjectData = {
          ...DEFAULT_PROJECT,
          id: `proj_${Date.now()}`,
          productName: json.data.productName || productName,
          tagline: json.data.tagline || `${productName} (Official Documentary)`,
          coreStory: json.data.coreStory || coreEmotion,
          docAngle: angle,
          overallConfidence: json.data.overallConfidence || 95,
          scenes: json.data.scenes,
        };
        onApplyGeneratedProject(fullProject);
      } else {
        // Fallback generator with customized name and Thai script
        const updatedScenes = DEFAULT_PROJECT.scenes.map((sc, idx) => ({
          ...sc,
          title: `${productName} - Part ${idx + 1}`,
          seed: Math.floor(Math.random() * 90000) + 10000,
        }));
        const fallbackProject: ProjectData = {
          ...DEFAULT_PROJECT,
          id: `proj_${Date.now()}`,
          productName,
          coreStory: coreEmotion,
          docAngle: angle,
          scenes: updatedScenes,
        };
        onApplyGeneratedProject(fallbackProject);
      }

      audioDirector.playSfx('lock');
      setIsGenerating(false);
      onClose();
    } catch (err) {
      clearInterval(stepInterval);
      setIsGenerating(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-md w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center text-white shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                AI Script & Storyboard Generator
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Powered by Gemini 3.7 Flash • Generates 4-Beat Arc & 16 Gen-Locked Scenes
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

        {/* Modal Body */}
        <div className="p-5 space-y-4">
          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-2">
              QUICK PRODUCT PRESETS
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PRODUCT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-2 rounded border text-left flex items-center space-x-2 cursor-pointer transition-all ${
                    productName === preset.name
                      ? 'bg-red-950/45 border-red-500 text-white font-semibold'
                      : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-800'
                  }`}
                >
                  <div
                    className="w-7 h-7 rounded-sm flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: preset.accentColor }}
                  >
                    {getPresetIcon(preset.icon)}
                  </div>
                  <div className="truncate">
                    <div className="text-xs truncate">{preset.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{preset.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1">
                  PRODUCT NAME
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1">
                  CATEGORY & INDUSTRY
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">
                DOCUMENTARY ANGLE
              </label>
              <select
                value={angle}
                onChange={(e) => setAngle(e.target.value as DocumentaryAngle)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
              >
                <option value="Behind the Tech">Behind the Tech (Engineering & Materials)</option>
                <option value="Founder Origin">Founder Origin (Heritage & Craftsmanship)</option>
                <option value="Lab Stress Test">Lab Stress Test (Robotics & Extreme Pressure)</option>
                <option value="Street Performance">Street Performance (Real-World High Adrenaline)</option>
                <option value="Sensory Cinematic">Sensory Cinematic (Macro Acoustics & Tactile)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">
                CORE STORY / EMOTION (THAI NARRATION THEME)
              </label>
              <textarea
                rows={2}
                value={coreEmotion}
                onChange={(e) => setCoreEmotion(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-white font-thai focus:outline-none focus:border-red-500 resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Live Generation Progress Steps */}
          {isGenerating && (
            <div className="bg-slate-950 border border-red-500/30 rounded p-4 space-y-2">
              <div className="flex items-center space-x-2 text-red-500 font-mono text-xs font-bold">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI DIRECTOR AT WORK...</span>
              </div>
              <div className="space-y-1.5 text-xs font-mono text-slate-400">
                <div className={`flex items-center space-x-2 ${generationStep >= 1 ? 'text-emerald-400' : 'text-slate-600'}`}>
                  <span>{generationStep >= 1 ? '✓' : '○'}</span>
                  <span>1. Structuring 4 Narrative Beats (Hook, Discovery, Proof, Resolution)</span>
                </div>
                <div className={`flex items-center space-x-2 ${generationStep >= 2 ? 'text-emerald-400' : 'text-slate-600'}`}>
                  <span>{generationStep >= 2 ? '✓' : '○'}</span>
                  <span>2. Generating 16 Granular 2-second Visual Prompts & Camera Angles</span>
                </div>
                <div className={`flex items-center space-x-2 ${generationStep >= 3 ? 'text-emerald-400' : 'text-slate-600'}`}>
                  <span>{generationStep >= 3 ? '✓' : '○'}</span>
                  <span>3. Authoring Synced Thai Voiceover Scripts & Phonetic Guides</span>
                </div>
                <div className={`flex items-center space-x-2 ${generationStep >= 4 ? 'text-emerald-400' : 'text-slate-600'}`}>
                  <span>{generationStep >= 4 ? '✓' : '○'}</span>
                  <span>4. Locking Gen-Lock Seed Continuity & Compliance Safe Zones</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            disabled={isGenerating}
            className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded text-xs font-semibold cursor-pointer transition-all active:scale-95 disabled:opacity-50 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Generating 16 Scenes...' : 'Generate 4-Beat Documentary Project'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
