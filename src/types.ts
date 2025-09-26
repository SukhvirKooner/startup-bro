// V2.0 Types for API-based generation
export interface GeneratorInputs {
  seed: string | null;
  user_idea: string | null;
  bro_level: 'lite' | 'classic' | 'unhinged';
}

export interface GeneratorOutput {
  idea: string;
  problem: string;
  selling_strategy: string;
}

export interface APIResponse {
  success: boolean;
  data?: GeneratorOutput;
  error?: APIError;
  provider?: 'groq' | 'gemini';
}

export interface APIError {
  code: 'HTTP_ERROR' | 'TIMEOUT' | 'INVALID_JSON' | 'SCHEMA_FAIL';
  message: string;
  action: string;
}

export interface APIConfig {
  timeout: number;
  retries: number;
}

export interface ShareCard {
  title: string;
  subtitle: string;
  bullets: string[];
  theme: string;
  image_url: string;
}

export interface TwitterShare {
  tweet_text: string;
  mentions: string[];
  share_url: string;
  attach_card_image: boolean;
}
