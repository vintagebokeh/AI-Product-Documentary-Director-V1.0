import React from 'react';
import { Scene } from '../types';

interface SceneVisualRendererProps {
  scene: Scene;
  aspectRatio: '16:9' | '9:16';
  isPlaying?: boolean;
  progressRatio?: number; // 0 to 1 inside the scene
  showHudOverlay?: boolean;
  showSafeMargins?: boolean;
  className?: string;
  isThumbnail?: boolean;
}

export const SceneVisualRenderer: React.FC<SceneVisualRendererProps> = ({
  scene,
  aspectRatio,
  isPlaying = false,
  progressRatio = 0.5,
  showHudOverlay = true,
  showSafeMargins = false,
  className = '',
  isThumbnail = false,
}) => {
  // Motion simulation calculation
  const zoomFactor = isPlaying ? 1 + progressRatio * 0.08 : 1.02;
  const panX = isPlaying ? (progressRatio - 0.5) * 12 : 0;
  const panY = isPlaying ? (progressRatio - 0.5) * 6 : 0;

  // Render thematic scene art based on category and id
  const renderSceneArtwork = () => {
    switch (scene.visualCategory) {
      case 'macro':
        return (
          <g>
            {/* Deep void background */}
            <radialGradient id={`macroGrad_${scene.id}`} cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#090d16" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#030712" />
            </radialGradient>
            <rect width="100%" height="100%" fill={`url(#macroGrad_${scene.id})`} />

            {/* Glowing particle lattice */}
            <g opacity="0.65" className={isPlaying ? 'animate-glow' : ''}>
              <circle cx="280" cy="180" r="12" fill="#ffffff" filter="blur(2px)" opacity="0.8" />
              <circle cx="340" cy="160" r="18" fill="#f87171" filter="blur(4px)" opacity="0.5" />
              <circle cx="220" cy="220" r="16" fill="#38bdf8" filter="blur(3px)" opacity="0.6" />
              <circle cx="480" cy="240" r="24" fill="#ffffff" opacity="0.9" />
              <circle cx="520" cy="190" r="14" fill="#ef4444" opacity="0.7" />
            </g>

            {/* Futuristic BOOST Sole Macro Structure */}
            <g transform="translate(180, 80)">
              {/* Midsole silhouette */}
              <path
                d="M 60 180 Q 140 100 260 110 T 420 160 Q 450 200 400 230 T 200 240 Q 100 230 60 180 Z"
                fill="#ffffff"
                fillOpacity="0.95"
                stroke="#ef4444"
                strokeWidth="3"
              />
              {/* Cellular foam texture matrix */}
              <g fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1">
                <circle cx="120" cy="160" r="14" />
                <circle cx="150" cy="155" r="16" />
                <circle cx="185" cy="150" r="15" />
                <circle cx="220" cy="148" r="17" />
                <circle cx="255" cy="152" r="15" fill="#fca5a5" />
                <circle cx="290" cy="160" r="16" />
                <circle cx="325" cy="170" r="18" />
                <circle cx="360" cy="185" r="16" />

                <circle cx="135" cy="185" r="15" />
                <circle cx="170" cy="180" r="17" fill="#fee2e2" />
                <circle cx="205" cy="178" r="16" />
                <circle cx="240" cy="180" r="18" />
                <circle cx="275" cy="185" r="16" />
                <circle cx="310" cy="195" r="15" fill="#f87171" />
                <circle cx="345" cy="205" r="14" />
              </g>

              {/* Crimson energy streak */}
              <path
                d="M 100 210 Q 240 190 380 220"
                stroke="#dc2626"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
              />
              <path
                d="M 120 200 Q 250 175 360 205"
                stroke="#f87171"
                strokeWidth="2"
                strokeDasharray="8,6"
                fill="none"
              />
            </g>
          </g>
        );

      case 'runner':
        return (
          <g>
            <linearGradient id={`runGrad_${scene.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <rect width="100%" height="100%" fill={`url(#runGrad_${scene.id})`} />

            {/* Asphalt road & perspective lines */}
            <path d="M 0 380 L 800 380 L 520 220 L 280 220 Z" fill="#090d16" />
            <line x1="400" y1="220" x2="400" y2="380" stroke="#f59e0b" strokeWidth="4" strokeDasharray="16,12" opacity="0.6" />

            {/* City morning sun flare */}
            <circle cx="560" cy="140" r="60" fill="#f97316" opacity="0.3" filter="blur(20px)" />
            <circle cx="560" cy="140" r="25" fill="#fef08a" opacity="0.6" filter="blur(8px)" />

            {/* Hero Runner Dynamic Silhouette */}
            <g transform="translate(320, 110)">
              {/* Torso & Head */}
              <circle cx="90" cy="45" r="16" fill="#f8fafc" />
              <path d="M 85 62 L 75 125 L 95 125 Z" fill="#e2e8f0" />
              {/* Running arms */}
              <path d="M 82 72 L 55 95 L 35 85" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M 88 72 L 115 90 L 135 110" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" fill="none" />
              {/* Running legs with shoe strike */}
              <path d="M 75 125 L 40 165 L 20 215" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" fill="none" />
              <path d="M 90 125 L 125 155 L 140 190" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" fill="none" />

              {/* Shoes - Glowing Ultraboost on foot */}
              <path d="M 10 215 L 35 215 L 42 225 L 5 225 Z" fill="#ef4444" />
              <circle cx="20" cy="220" r="12" fill="#ef4444" opacity="0.5" filter="blur(4px)" />
              <path d="M 130 190 L 155 190 L 160 200 L 125 200 Z" fill="#ffffff" />
            </g>

            {/* Speed trail ribbons */}
            <path d="M 280 325 Q 400 315 540 330" stroke="#ef4444" strokeWidth="3" opacity="0.8" />
            <path d="M 260 335 Q 380 325 520 340" stroke="#f87171" strokeWidth="1.5" strokeDasharray="10,8" opacity="0.9" />
          </g>
        );

      case 'lab':
        return (
          <g>
            <rect width="100%" height="100%" fill="#090d16" />
            {/* Lab Grid Matrix */}
            <g stroke="#1e293b" strokeWidth="1" opacity="0.5">
              {[...Array(9)].map((_, i) => (
                <line key={`hl_${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
              ))}
              {[...Array(16)].map((_, i) => (
                <line key={`vl_${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />
              ))}
            </g>

            {/* Robotic Testing Arm */}
            <g transform="translate(360, 60)">
              <rect x="20" y="0" width="40" height="90" fill="#334155" rx="4" />
              <circle cx="40" cy="90" r="14" fill="#0ea5e9" />
              <path d="M 30 104 L 20 180 L 60 180 L 50 104 Z" fill="#475569" />
              <rect x="15" y="180" width="50" height="15" fill="#ef4444" rx="2" />
              {/* Hydraulic piston rod */}
              <line x1="40" y1="90" x2="40" y2="180" stroke="#38bdf8" strokeWidth="4" />
            </g>

            {/* Test Base Platform & Shoe */}
            <rect x="250" y="270" width="300" height="30" fill="#1e293b" rx="4" stroke="#38bdf8" strokeWidth="2" />
            <path
              d="M 300 270 Q 370 210 470 230 T 520 270 Z"
              fill="#ffffff"
              stroke="#ef4444"
              strokeWidth="3"
            />

            {/* Holographic Stress Data Wave */}
            <path
              d="M 120 140 Q 180 80 240 140 T 360 140 T 480 90 T 600 140"
              stroke="#06b6d4"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray={isPlaying ? '8,4' : 'none'}
            />
            {/* Telemetry numbers */}
            <text x="120" y="70" fill="#38bdf8" fontSize="14" fontFamily="JetBrains Mono" fontWeight="bold">
              HYDRAULIC LOAD: 2,140 N [99.4% REBOUND]
            </text>
            <text x="120" y="92" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">
              STRESS CYCLE: #512,890 / DURATION: 0.04s
            </text>
          </g>
        );

      case 'exploded':
        return (
          <g>
            <rect width="100%" height="100%" fill="#070a13" />
            {/* Exploded parts stacked with alignment axis */}
            <line x1="400" y1="40" x2="400" y2="390" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,4" opacity="0.6" />

            {/* Upper Primeknit+ Layer */}
            <g transform="translate(250, 70)">
              <path d="M 30 50 Q 130 10 250 40 T 290 60 L 260 90 Q 140 70 20 80 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="310" y="65" fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono">
                01: PRIMEKNIT+ UPPER
              </text>
            </g>

            {/* Midsole Light BOOST Layer */}
            <g transform="translate(240, 165)">
              <path d="M 20 40 Q 140 10 270 30 T 310 50 L 290 85 Q 150 75 10 80 Z" fill="#f8fafc" stroke="#ef4444" strokeWidth="3" />
              <text x="330" y="65" fill="#ef4444" fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">
                02: LIGHT BOOST FOAM (-30% WEIGHT)
              </text>
            </g>

            {/* LEP 2.0 Torsion Plate */}
            <g transform="translate(280, 255)">
              <path d="M 20 20 L 180 20 L 210 35 L 50 35 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
              <text x="230" y="32" fill="#fca5a5" fontSize="12" fontFamily="JetBrains Mono">
                03: LINEAR ENERGY POINT 2.0
              </text>
            </g>

            {/* Continental Outsole Layer */}
            <g transform="translate(230, 310)">
              <path d="M 10 30 Q 150 15 290 25 L 285 45 Q 150 40 5 45 Z" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
              <text x="310" y="40" fill="#f59e0b" fontSize="12" fontFamily="JetBrains Mono">
                04: CONTINENTAL™ NATURAL RUBBER
              </text>
            </g>
          </g>
        );

      case 'city':
        return (
          <g>
            <linearGradient id={`cityGrad_${scene.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="50%" stopColor="#431407" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
            <rect width="100%" height="100%" fill={`url(#cityGrad_${scene.id})`} />

            {/* City skyline silhouettes */}
            <path d="M 40 400 L 40 240 L 90 240 L 90 400 Z" fill="#0f172a" />
            <path d="M 100 400 L 100 190 L 170 190 L 170 400 Z" fill="#090d16" />
            <path d="M 190 400 L 190 140 L 250 140 L 250 400 Z" fill="#0f172a" />
            <path d="M 270 400 L 270 210 L 330 210 L 330 400 Z" fill="#0b0f19" />
            <path d="M 500 400 L 500 160 L 580 160 L 580 400 Z" fill="#090d16" />
            <path d="M 600 400 L 600 230 L 680 230 L 680 400 Z" fill="#0f172a" />
            <path d="M 700 400 L 700 180 L 770 180 L 770 400 Z" fill="#090d16" />

            {/* Bridge Cable & Arch */}
            <path d="M 0 350 Q 400 180 800 350" stroke="#f97316" strokeWidth="3" fill="none" opacity="0.4" />

            {/* Hero Figure on Overlook */}
            <g transform="translate(370, 240)">
              <circle cx="30" cy="20" r="14" fill="#ffffff" />
              <path d="M 20 34 L 40 34 L 36 80 L 24 80 Z" fill="#e2e8f0" />
              <path d="M 24 80 L 15 130 L 10 130" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
              <path d="M 36 80 L 48 130 L 58 130" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
              {/* Shoes */}
              <circle cx="10" cy="132" r="6" fill="#ef4444" />
              <circle cx="58" cy="132" r="6" fill="#ef4444" />
            </g>
          </g>
        );

      case 'podium':
      default:
        return (
          <g>
            <radialGradient id={`podiumGrad_${scene.id}`} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="60%" stopColor="#0b0f19" />
              <stop offset="100%" stopColor="#030712" />
            </radialGradient>
            <rect width="100%" height="100%" fill={`url(#podiumGrad_${scene.id})`} />

            {/* Glowing Studio Ring on Floor */}
            <ellipse cx="400" cy="330" rx="260" ry="60" fill="none" stroke="#ef4444" strokeWidth="3" opacity="0.8" />
            <ellipse cx="400" cy="330" rx="200" ry="45" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />

            {/* 3D Floating Ultraboost Shoe */}
            <g transform={`translate(${300 + (isPlaying ? Math.sin(progressRatio * Math.PI * 2) * 8 : 0)}, ${140 + (isPlaying ? Math.cos(progressRatio * Math.PI * 2) * 5 : 0)}) rotate(-8)`}>
              {/* Shadow underneath */}
              <ellipse cx="100" cy="170" rx="110" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

              {/* Upper Body */}
              <path
                d="M 10 90 Q 70 30 150 45 T 230 85 Q 245 115 220 135 T 100 145 Q 20 135 10 90 Z"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="2"
              />

              {/* 3 Stripes Branding */}
              <path d="M 105 75 L 120 125" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
              <path d="M 125 70 L 140 125" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
              <path d="M 145 68 L 160 125" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

              {/* Light BOOST Midsole Sculpt */}
              <path
                d="M 5 125 Q 90 115 180 125 T 240 140 Q 230 165 170 165 T 20 160 Q -5 145 5 125 Z"
                fill="#ffffff"
                stroke="#ef4444"
                strokeWidth="3.5"
              />

              {/* Red Heel Counter Accent */}
              <path d="M 210 95 Q 240 110 225 140 Q 205 130 210 95 Z" fill="#ef4444" />
            </g>

            {/* Studio Rim Light beams */}
            <path d="M 180 0 L 290 400" stroke="#38bdf8" strokeWidth="2" opacity="0.25" />
            <path d="M 620 0 L 510 400" stroke="#ef4444" strokeWidth="2" opacity="0.3" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none bg-black flex items-center justify-center ${className}`}
      style={{
        aspectRatio: aspectRatio === '16:9' ? '16/9' : '9/16',
      }}
    >
      {/* Visual Canvas Stage */}
      <div
        className="w-full h-full relative transition-transform duration-100 ease-out"
        style={{
          transform: `scale(${zoomFactor}) translate(${panX}px, ${panY}px)`,
        }}
      >
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          {renderSceneArtwork()}
        </svg>
      </div>

      {/* GEN-LOCK HUD & Camera Overlays */}
      {showHudOverlay && !isThumbnail && (
        <div className="absolute inset-0 pointer-events-none p-3 flex flex-col justify-between">
          {/* Top HUD Bar */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded border border-white/10">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1.5 text-red-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                <span>REC 1080p 24FPS</span>
              </span>
              <span className="text-slate-300">TC: 00:00:{String(scene.id * 2 - 2).padStart(2, '0')}:14</span>
              <span className="text-cyan-400 font-semibold">{scene.cameraShot}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded text-[9px] font-bold">
                GEN-LOCK #{scene.seed} [PASS {scene.continuityConfidence}%]
              </span>
            </div>
          </div>

          {/* Center 3D Tracking Crosshair & Anchors */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
            <div className="w-28 h-28 border border-dashed border-red-500/60 rounded flex items-center justify-center">
              <div className="w-3 h-3 border-t-2 border-l-2 border-cyan-400 absolute -top-1 -left-1"></div>
              <div className="w-3 h-3 border-t-2 border-r-2 border-cyan-400 absolute -top-1 -right-1"></div>
              <div className="w-3 h-3 border-b-2 border-l-2 border-cyan-400 absolute -bottom-1 -left-1"></div>
              <div className="w-3 h-3 border-b-2 border-r-2 border-cyan-400 absolute -bottom-1 -right-1"></div>
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
            </div>
          </div>

          {/* Bottom Overlay: Audio Waveform + Kinetic Thai Subtitle */}
          <div className="flex flex-col items-center space-y-2 pb-2">
            {/* Animated Thai Subtitle Box */}
            <div
              className={`px-4 py-1.5 rounded-lg max-w-[85%] text-center backdrop-blur-md shadow-2xl transition-all duration-300 ${
                scene.subtitleStyle === 'kinetic-bold'
                  ? 'bg-red-600/90 text-white font-thai-bold text-sm sm:text-base border border-red-400 tracking-wide uppercase'
                  : scene.subtitleStyle === 'cinematic-glow'
                  ? 'bg-black/75 text-amber-300 font-thai text-sm sm:text-base border border-amber-500/40 shadow-amber-500/20'
                  : scene.subtitleStyle === 'karaoke-highlight'
                  ? 'bg-slate-900/90 text-cyan-300 font-thai text-sm sm:text-base border border-cyan-500/50'
                  : 'bg-black/60 text-slate-100 font-thai text-xs sm:text-sm'
              }`}
            >
              <p className="leading-snug drop-shadow-md">
                {scene.subtitleText}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Safe Margins Overlay (TikTok 9:16 Guides) */}
      {showSafeMargins && (
        <div className="absolute inset-0 pointer-events-none border-2 border-yellow-500/40 m-4 flex flex-col justify-between p-2">
          <div className="text-[9px] font-mono text-yellow-400 bg-black/70 px-1.5 py-0.5 rounded self-start">
            TIKTOK / REELS SAFE MARGIN (80% HERO ZONE)
          </div>
          <div className="h-16 border-t border-dashed border-red-500/50 text-[8px] font-mono text-red-300 flex items-center justify-center bg-red-950/20">
            UI INTERACTION DANGER ZONE (CAPTIONS / BUTTONS)
          </div>
        </div>
      )}
    </div>
  );
};
