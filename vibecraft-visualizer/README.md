# VibeVisualizer 🎤✨

Real-time speech-to-3D visualization system that transforms presentations into immersive spatial experiences.

## Problem Statement
Traditional presentation tools are static and fail to adapt to live speech, creating a "static gap" that reduces engagement. VibeVisualizer bridges this gap with zero-latency 3D visualizations that evolve in real-time based on spoken content.

## Tech Stack
- **Frontend:** React + Vite, React Three Fiber, Socket.io-client, Web Speech API
- **Backend:** Node.js + Express, Socket.io, Gemini 1.5 Flash
- **3D Engine:** Three.js with post-processing effects
- **Design:** Glassmorphism, Neon/Cyberpunk Aesthetic
- **AI Integration:** Google Gemini for Intent Extraction, RAG for Asset Matching

## Architecture
```mermaid
graph TD
    User[User Speech] -->|Web Speech API| Frontend[React Frontend]
    Frontend -->|Socket.io| Backend[Node.js Backend]
    Backend -->|Text| LLM[Gemini 1.5 Flash]
    LLM -->|Intent JSON| RAG[RAG Service]
    RAG -->|Keywords| AssetLib[Asset Library]
    AssetLib -->|Matches| Mapper[Intent Mapper]
    Mapper -->|Visual Command| Frontend
    Frontend -->|Three.js| Canvas[3D Scene]
```


## Setup

### Prerequisites
- Node.js v18+
- Google Gemini API Key

### Backend
1. Navigate to backend: `cd backend`
2. Install dependencies: `npm install`
3. Configure environment:
   - Create `.env` file (see `.env.example` or below)
   - Add `GEMINI_API_KEY=your_key`
4. Start server: `npm run dev`

### Frontend
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

## Prompts
See `prompts.json` for the system prompt used.

## Usage
1. Open the frontend (http://localhost:5173).
2. Click "INITIALIZE" to start listening.
3. Speak phrases like:
   - "Blockchain technology allows for decentralized systems."
   - "Nature is growing wild and organic."
   - "Let's think about abstract concepts."
4. Watch the 3D scene evolve with objects matching your speech keywords and vibe.
