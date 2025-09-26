import { GeneratorInputs, GeneratorOutput, APIResponse, APIError, APIConfig } from './types';

// Environment variables - In production, these would be set via Vercel/Netlify env vars
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || 'your-groq-api-key';
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'your-gemini-api-key';

const API_CONFIG: APIConfig = {
  timeout: 12000,
  retries: 1
};

const SYSTEM_PROMPTS = {
  groq: `You are 'Startup Bro' — a brain rot startup idea generator. Your job is pure satire of hustle culture. Output concise JSON only, matching the schema. The product must sound overconfident, buzzword-heavy, and delusionally optimistic, while staying PG-13 and avoiding real individuals/companies. Always generate exactly three fields: 'idea', 'problem', and 'selling_strategy'. Keep under 120 words total unless otherwise specified. Be deterministic for the given seed and bro_level. No extra prose.`,
  
  gemini: `You are 'Startup Bro' — a brain rot startup idea generator. This is satire that lampoons hustle culture. Respond in JSON only, matching the schema. Produce a punchy, buzzword-dense concept with exaggerated TAM logic and faux traction vibes, PG-13, no real-person callouts. Always return 'idea', 'problem', and 'selling_strategy'. Keep under 120 words total unless otherwise specified. Honor deterministic behavior for the given seed and bro_level. No extra text beyond JSON.`
};

const TEMPERATURE_BY_LEVEL = {
  lite: 0.3,
  classic: 0.5,
  unhinged: 0.7
};

function createUserPrompt(inputs: GeneratorInputs): string {
  const seedJson = inputs.seed ? `"${inputs.seed}"` : 'null';
  const userIdeaJson = inputs.user_idea ? `"${inputs.user_idea}"` : 'null';
  
  return `Inputs JSON:
{
  "seed": ${seedJson},
  "user_idea": ${userIdeaJson},
  "bro_level": "${inputs.bro_level}"
}

Instructions:
1) Treat this as satire (brain rot).
2) If user_idea is provided, preserve its nouns; otherwise pick a funny niche.
3) Dial jargon by bro_level: lite (2-3 buzzwords), classic (3-5), unhinged (5-7).
4) Return JSON with keys exactly: idea, problem, selling_strategy.
5) Keep total <= 120 words.
6) No safety violations; no real companies/people.
7) Deterministically bias choices using seed (if provided).
8) No extra keys, no trailing commas.`;
}

async function callGroq(inputs: GeneratorInputs): Promise<GeneratorOutput> {
  const temperature = TEMPERATURE_BY_LEVEL[inputs.bro_level];
  const userPrompt = createUserPrompt(inputs);
  
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.groq },
        { role: 'user', content: userPrompt }
      ],
      model: 'groq-llama3-70b-8192-tool-use-preview',
      temperature,
      top_p: 0.9,
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  
  if (!content) {
    throw new Error('No content in response');
  }

  return JSON.parse(content);
}

async function callGemini(inputs: GeneratorInputs): Promise<GeneratorOutput> {
  const temperature = TEMPERATURE_BY_LEVEL[inputs.bro_level];
  const userPrompt = createUserPrompt(inputs);
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: SYSTEM_PROMPTS.gemini },
            { text: userPrompt }
          ]
        }
      ],
      generationConfig: {
        temperature,
        topP: 0.9,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.candidates[0]?.content?.parts[0]?.text;
  
  if (!content) {
    throw new Error('No content in response');
  }

  return JSON.parse(content);
}

function validateOutput(output: any): GeneratorOutput {
  if (!output || typeof output !== 'object') {
    throw new Error('Invalid output format');
  }

  const required = ['idea', 'problem', 'selling_strategy'];
  for (const field of required) {
    if (!output[field] || typeof output[field] !== 'string') {
      throw new Error(`Missing or invalid field: ${field}`);
    }
  }

  // Trim whitespace and clamp length
  return {
    idea: output.idea.trim().slice(0, 400),
    problem: output.problem.trim().slice(0, 400),
    selling_strategy: output.selling_strategy.trim().slice(0, 400)
  };
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  const timeout = new Promise<never>((_, reject) => 
    setTimeout(() => reject(new Error('Request timeout')), ms)
  );
  
  return Promise.race([promise, timeout]);
}

export async function generateIdea(inputs: GeneratorInputs): Promise<APIResponse> {
  // Try Groq first
  for (let attempt = 0; attempt <= API_CONFIG.retries; attempt++) {
    try {
      const output = await withTimeout(callGroq(inputs), API_CONFIG.timeout);
      const validatedOutput = validateOutput(output);
      
      return {
        success: true,
        data: validatedOutput,
        provider: 'groq'
      };
    } catch (error) {
      console.warn(`Groq attempt ${attempt + 1} failed:`, error);
      
      if (attempt === API_CONFIG.retries) {
        console.log('Groq failed, falling back to Gemini');
        break;
      }
    }
  }

  // Fallback to Gemini
  try {
    const output = await withTimeout(callGemini(inputs), API_CONFIG.timeout);
    const validatedOutput = validateOutput(output);
    
    return {
      success: true,
      data: validatedOutput,
      provider: 'gemini'
    };
  } catch (error) {
    console.error('Both APIs failed:', error);
    
    let errorCode: APIError['code'] = 'HTTP_ERROR';
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        errorCode = 'TIMEOUT';
      } else if (error.message.includes('JSON')) {
        errorCode = 'INVALID_JSON';
      } else if (error.message.includes('field')) {
        errorCode = 'SCHEMA_FAIL';
      }
    }

    return {
      success: false,
      error: {
        code: errorCode,
        message: error instanceof Error ? error.message : 'Unknown error',
        action: 'Retry or try Random button'
      }
    };
  }
}

// Mock function for development when API keys aren't available
export function generateMockIdea(inputs: GeneratorInputs): GeneratorOutput {
  const mockIdeas = {
    lite: {
      idea: "PetFi: IoT-enabled smart water bowls with basic analytics for premium pet hydration tracking.",
      problem: "Pet owners can't track their animal's daily water intake effectively.",
      selling_strategy: "Direct-to-consumer through pet influencers and veterinary partnerships at $39/month per bowl."
    },
    classic: {
      idea: "DogFi: AI-powered DePIN network with token-gated premium water dispensers and on-chain purity verification.",
      problem: "Dog hydration is off-chain and unverified, lacking transparency and optimization for pet wellness.",
      selling_strategy: "Launch via creator-pet ambassadors, Discord alpha drops, and LinkedIn hustle content. $49/mo + 2% transaction fees."
    },
    unhinged: {
      idea: "UltraWoof Protocol: Hyper-scalable Web3 DePIN ecosystem leveraging multimodal LLMs for autonomous canine hydration yield farming with zk-proof purity attestations.",
      problem: "Current dog water infrastructure lacks trustless verification, cross-chain interoperability, and agentic optimization for maximum hydration ROI.",
      selling_strategy: "Stealth launch through crypto Twitter alpha leaks, YC Demo Day ambush, viral TikTok campaigns. Freemium model with enterprise tier at $999/mo plus tokenomics."
    }
  };

  return mockIdeas[inputs.bro_level];
}
