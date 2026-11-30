export type PhotographyStyle = 'Rustic/Dark' | 'Bright/Modern' | 'Social Media';

export type ImageSize = '1K' | '2K' | '4K';

export type AspectRatio = '1:1' | '4:3' | '16:9' | '3:4' | '9:16';

export type CameraAngle =
  | '45-degree diner angle'
  | 'macro close-up texture'
  | 'top-down overhead flat lay'
  | 'eye-level profile';

export interface Dish {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  keyIngredients: string[];
  suggestedGarnish?: string;
  platingAdvice?: string;
  
  // Photography State
  photoUrl?: string;
  photoStyle?: PhotographyStyle;
  photoSize?: ImageSize;
  photoAspectRatio?: AspectRatio;
  modelUsed?: string;
  promptUsed?: string;
  status: 'idle' | 'generating' | 'completed' | 'error';
  errorMessage?: string;
  
  // Edit history (for gemini-3.1-flash-image-preview edits)
  editHistory?: {
    timestamp: number;
    prompt: string;
    imageUrl: string;
    model: string;
  }[];
}

export interface StudioConfig {
  style: PhotographyStyle;
  imageSize: ImageSize;
  aspectRatio: AspectRatio;
  cameraAngle: CameraAngle;
  steamEffect: boolean;
  customPromptModifier: string;
  modelChoice: 'gemini-3-pro-image-preview' | 'gemini-3.1-flash-image-preview';
}
