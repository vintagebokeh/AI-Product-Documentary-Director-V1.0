import { ProjectData } from '../types';

export interface ProductPreset {
  id: string;
  name: string;
  category: string;
  brand: string;
  angle: 'Behind the Tech' | 'Founder Origin' | 'Lab Stress Test' | 'Street Performance' | 'Sensory Cinematic';
  subjectType: 'Physical Product' | 'App / Digital' | 'Wearable Tech' | 'Automotive' | 'Beverage / CPG';
  tagline: string;
  coreStory: string;
  icon: string;
  accentColor: string;
}

export const PRODUCT_PRESETS: ProductPreset[] = [
  {
    id: 'preset_adidas',
    name: 'Adidas Ultraboost Light',
    category: 'Footwear & Athletic',
    brand: 'Adidas Running',
    angle: 'Behind the Tech',
    subjectType: 'Physical Product',
    tagline: 'Epic Energy. Lightest Ever. (เบาขึ้น 30% ทรงพลังกว่าเดิม)',
    coreStory: 'ความเบาสบายที่พร้อมไปกับคุณทุกที่ ปลดล็อคพลังขับเคลื่อนในทุกจังหวะก้าว',
    icon: 'Footprints',
    accentColor: '#ef4444',
  },
  {
    id: 'preset_sony',
    name: 'Sony WH-1000XM5',
    category: 'Acoustics & Audio Tech',
    brand: 'Sony Audio',
    angle: 'Sensory Cinematic',
    subjectType: 'Wearable Tech',
    tagline: 'Your World. Nothing Else. (ความเงียบสงัดที่คุณควบคุมได้)',
    coreStory: 'ระบบตัดเสียงรบกวน Dual Processor V1 ที่เนรมิตให้โลกทั้งใบเงียบสงบในเสี้ยววินาที',
    icon: 'Headphones',
    accentColor: '#3b82f6',
  },
  {
    id: 'preset_dyson',
    name: 'Dyson Supersonic Nural',
    category: 'Beauty Tech & Thermodynamics',
    brand: 'Dyson Lab',
    angle: 'Behind the Tech',
    subjectType: 'Physical Product',
    tagline: 'Scalp Protect Mode. Intelligent Heat. (ปกป้องหนังศีรษะ ด้วยเซ็นเซอร์อัจฉริยะ)',
    coreStory: 'เซ็นเซอร์ Time-of-Flight วัดระยะห่างและปรับอุณหภูมิอัตโนมัติ เพื่อผมเงางามสุขภาพดี',
    icon: 'Wind',
    accentColor: '#ec4899',
  },
  {
    id: 'preset_chatramue',
    name: 'ChaTraMue Premium Thai Tea',
    category: 'Food & Beverage / CPG',
    brand: 'ChaTraMue 1945',
    angle: 'Founder Origin',
    subjectType: 'Beverage / CPG',
    tagline: 'The Original Thai Tea Since 1945 (รสชาติระดับตำนาน จากยอดชาเชียงราย)',
    coreStory: 'ศิลปะการเบลนด์ใบชาอัสสัมหมักบ่มพิเศษ ผสานกลิ่นหอมและสีส้มอำพันอันเป็นเอกลักษณ์ไทย',
    icon: 'Coffee',
    accentColor: '#f97316',
  },
  {
    id: 'preset_apple',
    name: 'Apple Vision Pro',
    category: 'Spatial Computing',
    brand: 'Apple Design Studio',
    angle: 'Sensory Cinematic',
    subjectType: 'Wearable Tech',
    tagline: 'Welcome to the era of spatial computing. (สู่อนาคตแห่งโลกคอมพิวเตอร์เชิงพื้นที่)',
    coreStory: 'การผสานโลกจริงและโลกเสมือนด้วยกระจกลามิเนต 3 มิติ และระบบตรวจจับสายตาระดับมิลลิวินาที',
    icon: 'Glasses',
    accentColor: '#8b5cf6',
  },
];
