export type TabType = 'preview' | 'storyboard' | 'genlock' | 'script-voice' | 'compliance';

export type DocumentaryAngle = 
  | 'Behind the Tech' 
  | 'Founder Origin' 
  | 'Lab Stress Test' 
  | 'Street Performance' 
  | 'Sensory Cinematic';

export type SubjectType = 
  | 'Physical Product' 
  | 'App / Digital' 
  | 'Wearable Tech' 
  | 'Automotive' 
  | 'Beverage / CPG';

export type TargetPlatform = 'TikTok' | 'Shopee' | 'Facebook' | 'Instagram Reels' | 'YouTube Shorts';

export type SubtitleStyle = 'kinetic-bold' | 'cinematic-glow' | 'minimal-bottom' | 'karaoke-highlight';

export type VisualAnchorType = 'product_hero' | 'character_action' | 'material_macro' | 'lifestyle_context';

export type ContinuityStatusLevel = 'pass' | 'warning' | 'locked' | 'na';

export interface SceneContinuity {
  face: ContinuityStatusLevel;
  product: ContinuityStatusLevel;
  environment: ContinuityStatusLevel;
  state: ContinuityStatusLevel;
}

export interface Scene {
  id: number;
  clipId: 1 | 2 | 3 | 4;
  clipName: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  duration: number;
  title: string;
  visualPrompt: string;
  cameraShot: string;
  cameraMovement: string;
  lighting: string;
  focalLength: string;
  keepFaceAndProduct: boolean;
  thaiScript: string;
  thaiScriptPhonetic: string;
  subtitleText: string;
  subtitleStyle: SubtitleStyle;
  visualAnchorType: VisualAnchorType;
  continuityStatus: SceneContinuity;
  continuityConfidence: number;
  locked: boolean;
  seed: number;
  visualCategory: 'macro' | 'runner' | 'lab' | 'city' | 'exploded' | 'podium' | 'material' | 'lifestyle';
  driftNotes?: string;
}

export interface ClipBeatInfo {
  id: 1 | 2 | 3 | 4;
  title: string;
  name: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  description: string;
  objective: string;
  sceneIds: number[];
  color: string;
}

export interface ProjectData {
  id: string;
  productName: string;
  brand: string;
  tagline: string;
  coreStory: string;
  docAngle: DocumentaryAngle;
  subjectType: SubjectType;
  targetPlatforms: TargetPlatform[];
  continuityLocks: {
    faceLock: boolean;
    productLock: boolean;
    environmentLock: boolean;
    stateContinuity: boolean;
  };
  overallConfidence: number;
  aspectRatio: '16:9' | '9:16';
  resolution: '1080p' | '4K';
  voiceActor: string;
  voiceSpeed: number;
  voicePitch: number;
  musicTrack: string;
  musicVolume: number;
  voiceVolume: number;
  sfxVolume: number;
  scenes: Scene[];
  referenceAssets: {
    productCadModel: string;
    heroCharacterFaceId: string;
    lightingColorTemp: string;
    physicsStateAnchor: string;
  };
}

export interface ComplianceRule {
  id: string;
  platform: TargetPlatform | 'General';
  category: 'Safe Margins' | 'Claims & Evidence' | 'Thai Law & FDA' | 'Audio & Music' | 'Pacing & Retention';
  title: string;
  status: 'PASS' | 'WARNING' | 'NEEDS_REVIEW';
  detail: string;
  recommendation?: string;
}
