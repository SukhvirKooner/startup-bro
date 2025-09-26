# 🧠💀 Startup Bro — Brain Rot Idea Generator v2.0

One-click satirical startup idea generator with API fallback system. Creates brain rot content that parodies hustle culture using AI-powered generation with Groq → Gemini fallback.

## ✨ Features

- **One-Click Generation**: Random button for instant brain rot ideas
- **API Fallback System**: Groq primary, Gemini fallback with timeout handling  
- **3 Simple Inputs**: Seed (optional), User Idea (optional), Bro Level
- **Brain Rot Levels**: Lite (2-3 buzzwords), Classic (3-5), Unhinged (5-7)
- **Simplified Output**: Idea, Problem, Strategy (120 words max)
- **Social Sharing**: Twitter integration with card images
- **Neon UI**: Cyberpunk brain rot aesthetic with animations
- **Error Handling**: Comprehensive retry logic and user-friendly messages

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **APIs**: Groq (primary) + Google Gemini (fallback)
- **Styling**: Cyberpunk neon theme with CSS animations
- **Build**: Vite with hot module replacement

## 🚀 Quick Start

### Development Setup

```bash
# Install dependencies
npm install

# Create environment file (optional for mock mode)
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables (Optional)

Create `.env` file for API mode:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

**Without API keys**: App runs in mock mode with pre-generated brain rot content.

## 📋 Usage

### Simple 3-Input Interface

1. **🎯 Seed** (optional): For repeatable results (e.g., `viral-hustle-420`)
2. **💡 Your Idea** (optional): Gets "bro-ified" with buzzwords  
3. **🔥 Bro Level**: Controls buzzword intensity
   - 😇 **Lite**: 2-3 buzzwords, mild satire
   - 😎 **Classic**: 3-5 buzzwords, standard bro energy  
   - 🤯 **Unhinged**: 5-7 buzzwords, maximum brain rot

### One-Click Actions

- **🚀 Generate**: Create idea with current inputs
- **🎲 Random**: Auto-generate seed and create instant brain rot
- **📋 Copy**: Click any section to copy to clipboard
- **🐦 Share**: Tweet with attribution to creators

## 🎯 Example Output

Input: `user_idea: "AI nap pods for offices"`, `bro_level: "unhinged"`

```json
{
  "idea": "UltraRest Protocol: Hyper-scalable Web3 DePIN ecosystem leveraging multimodal LLMs for autonomous office sleep yield farming with zk-proof rest attestations.",
  "problem": "Current office rest infrastructure lacks trustless verification, cross-chain interoperability, and agentic optimization for maximum productivity ROI.",
  "selling_strategy": "Stealth launch through crypto Twitter alpha leaks, YC Demo Day ambush, viral TikTok campaigns. Freemium model with enterprise tier at $999/mo plus tokenomics."
}
```

## ⚡ API Architecture

### Fallback Flow
1. **Groq API** (primary): Llama 3 70B with 12s timeout
2. **Gemini API** (fallback): If Groq fails or times out
3. **Mock Mode** (development): Pre-generated content if no API keys

### Error Handling
- **HTTP_ERROR**: Upstream API issues → retry then fallback
- **TIMEOUT**: Request exceeded 12s → switch to backup
- **INVALID_JSON**: Bad response format → parse and retry
- **SCHEMA_FAIL**: Output validation failed → attempt repair

### Temperature by Bro Level
- **Lite**: 0.3 (consistent, mild)
- **Classic**: 0.5 (balanced creativity)  
- **Unhinged**: 0.7 (maximum chaos)

## 🎨 Brain Rot Theme

### Visual Design
- **Neon Colors**: Pink, cyan, yellow gradients
- **Dark Background**: Black with radial color bursts
- **Animations**: Rainbow text effects, glowing borders
- **Typography**: Inter font with heavy weights
- **Glass Morphism**: Blurred backgrounds with neon borders

### UX Patterns
- **Instant Feedback**: Toast notifications for copy actions
- **Loading States**: Animated spinners with "Cooking..." text
- **Error Recovery**: Friendly messages with retry options
- **Mobile First**: Responsive design for all devices

## 🔒 Content Safety

- **Satirical Focus**: Parodies culture, not individuals
- **PG-13 Content**: No slurs, harassment, or explicit content
- **Fictional Brands**: Avoids real company names
- **Boundaries**: Medical/financial advice prohibited

## 📤 Social Features

### Twitter Integration
- **Share Text**: "would u invest in this? try out Startup Bro made by @Sukhvir_Kooner @cookeddev @advolt"
- **Attribution**: Credits to creators in every share
- **Card Images**: Dynamic OG image generation (planned)

### Copy & Share
- **Individual Sections**: Click any output box to copy
- **Full Copy**: Copy all three sections formatted
- **Toast Feedback**: Visual confirmation of copy actions

## 🧪 Development Mode

When API keys aren't configured, the app automatically runs in mock mode with:

- **Realistic Delays**: 1.5s simulation of API calls
- **Bro Level Variation**: Different content based on intensity
- **Error Testing**: Simulate various failure modes
- **Full UI**: Complete interface testing without API costs

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run preview
```

### Environment Setup
Set API keys in your deployment platform:
- `VITE_GROQ_API_KEY`
- `VITE_GEMINI_API_KEY`

Platforms: Vercel, Netlify, GitHub Pages

## 👥 Credits

Built by:
- [@Sukhvir_Kooner](https://twitter.com/Sukhvir_Kooner) 
- [@cookeddev](https://twitter.com/cookeddev)
- [@advolt](https://twitter.com/advolt)

## ⚠️ Disclaimer

This is satirical brain rot content designed to parody startup culture. Not investment advice. All companies and metrics are fictional. Made for entertainment and cultural commentary.

---

**Remember**: Stay based, keep grinding, and always be shipping that brain rot! 🧠💀🚀
