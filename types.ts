
export type SomaticType = 'tension' | 'positive' | 'armor';

export type BodyPartId = 
  | 'head' 
  | 'throat' 
  | 'heart' 
  | 'belly' 
  | 'upper_thighs' 
  | 'arms'
  | 'hands' 
  | 'feet'
  | 'thumb_nail'
  | 'shoulders'
  | 'solar_plexus';

export interface ProtocolSet {
  soft: string; // Level 1-4: Gentle/Regenerative
  hard: string; // Level 5-10: Explosive/Release
}

export interface Toolkit {
  fix: ProtocolSet;
  mind: ProtocolSet;
  sense: ProtocolSet;
  habit: ProtocolSet;
  fuel: ProtocolSet;
}

export interface BodyPartData {
  id: BodyPartId;
  type: SomaticType;
  name: string;
  rootEmotion: string;
  explanation: string;
  simpleTerms: string;
  toolkit: Toolkit;
  heatmapValue: number;
}
