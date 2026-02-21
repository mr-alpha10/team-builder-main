# TeamBuilder AI v2.0

AI-powered hackathon team matching platform with **LangGraph agentic pipeline** + multi-provider AI.

## What's New in v2.0 (Merged)

| Feature | Description |
|---------|-------------|
| **LangGraph StateGraph** | Planner → Tool Runner → Responder agentic pipeline |
| **Zod-validated Tools** | `match_candidates_by_skill` + `draft_intro_message` |
| **Google OAuth** | One-click Google sign-in |
| **Refresh Tokens** | Auto-refresh on 401, silent re-auth |
| **Rate Limiting** | API + auth endpoint rate limits |
| **Input Validation** | express-validator middleware |
| **Helmet Security** | HTTP security headers |
| **Password Reset** | Forgot/reset password flow |
| **Complete Profile** | Onboarding step after signup |
| **Theme Toggle** | Dark/light mode |
| **Multi-Provider AI** | Gemini, OpenAI, Claude, Groq |
| **Dual AI Modes** | Toggle LangGraph vs Simple chat in UI |
| **Auto-Fallback** | If LangGraph fails, falls back to simple AI |

## Architecture

```
React Frontend ──▶ Express.js Backend
                    ├── /api/ai/chat          (Simple Context Injection)
                    ├── /api/ai/langgraph/chat (LangGraph Pipeline)
                    │     Planner → ToolRunner → Responder
                    ├── /api/auth  (JWT + Refresh + Google OAuth)
                    ├── /api/users, /api/projects, /api/match
                    └── MongoDB Atlas
```

## Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env   # Fill in your values
node seed.js           # Populate demo data
npm start              # http://localhost:5001
```

### Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

### Mobile (optional)
```bash
cd mobile && npm install
# Update API_URL in screens/LoginScreen.js
npx expo start
```

## Demo Login
```
Email: priya@demo.com
Password: demo123
```

## Tech Stack

Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Helmet, Rate Limiter, express-validator, Google OAuth, LangChain/LangGraph, Zod, React, Vite, Axios, React Router, Expo

## License
MIT
