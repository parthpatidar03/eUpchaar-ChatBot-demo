# eSathi Chatbot - System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                          │
│                    http://localhost:3000                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (React + Vite)                    │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  App.jsx                                                  │  │
│  │  - Chat Interface UI                                      │  │
│  │  - Message display                                        │  │
│  │  - Input handling                                         │  │
│  │  - Quick action buttons                                   │  │
│  │  - Medical theme (Tailwind CSS)                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ axios.post('/api/chat')           │
│                              ▼                                   │
│                    Vite Proxy (/api → :5000)                    │
└─────────────────────────────┬────────────────────────────────────┘
                              │
                              │ Proxied to Backend
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js + Express)                   │
│                    http://localhost:5000                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  server.js                                                │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  POST /api/chat                                     │  │  │
│  │  │  - Receive user message                             │  │  │
│  │  │  - Validate input                                   │  │  │
│  │  │  - Forward to AI Service                            │  │  │
│  │  │  - Return bot response                              │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  GET /api/health                                    │  │  │
│  │  │  - Health check endpoint                            │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ axios.post('http://localhost:8000/chat')
│                              ▼                                   │
└─────────────────────────────┬────────────────────────────────────┘
                              │
                              │ HTTP Request
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                 AI SERVICE (Python + Flask)                     │
│                    http://localhost:8000                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  app.py                                                   │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  POST /chat                                         │  │  │
│  │  │  1. Receive message                                 │  │  │
│  │  │  2. Check if medical query (keyword matching)       │  │  │
│  │  │  3. If NOT medical → return redirect message        │  │  │
│  │  │  4. If medical → send to Gemini AI                  │  │  │
│  │  │  5. Add medical disclaimer if needed                │  │  │
│  │  │  6. Return response                                 │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  is_medical_query()                                 │  │  │
│  │  │  - Medical keyword detection                        │  │  │
│  │  │  - Pattern matching                                 │  │  │
│  │  │  - Domain restriction logic                         │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ API Call                          │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │        Google Gemini AI API                              │  │
│  │        (gemini-pro model)                                │  │
│  │        - Natural language understanding                  │  │
│  │        - Medical knowledge                               │  │
│  │        - Context-aware responses                         │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘


DATA FLOW EXAMPLE:
─────────────────

User types: "I need first aid for a burn"
    │
    ▼
[Frontend] Sends to /api/chat
    │
    ▼
[Backend] Receives, forwards to AI service
    │
    ▼
[AI Service] 
    ├─ is_medical_query("burn") → TRUE ✅
    ├─ Sends to Gemini: "User needs first aid for burn..."
    ├─ Gemini returns: "Step 1: Cool the burn..."
    └─ Adds disclaimer
    │
    ▼
[Backend] Returns response
    │
    ▼
[Frontend] Displays in chat
    │
    ▼
User sees: "Step 1: Cool the burn under running water..."


NON-MEDICAL QUERY EXAMPLE:
──────────────────────────

User types: "What's the weather?"
    │
    ▼
[Frontend] Sends to /api/chat
    │
    ▼
[Backend] Forwards to AI service
    │
    ▼
[AI Service]
    ├─ is_medical_query("weather") → FALSE ❌
    └─ Returns redirect: "I'm eSathi, I can only help with medical..."
    │
    ▼
[Backend] Returns response
    │
    ▼
[Frontend] Displays redirect message
    │
    ▼
User sees: "I'm eSathi, your medical assistant. Please ask about healthcare..."


ENVIRONMENT VARIABLES:
─────────────────────

.env Files Location:
├── server/.env
│   └── PORT=5000
│       AI_SERVICE_URL=http://localhost:8000
│
└── ai-service/.env
    └── GEMINI_API_KEY=your_actual_key_here


TECH STACK LAYERS:
─────────────────

┌──────────────────────────────────────┐
│  Presentation Layer                  │
│  - React 18                          │
│  - Tailwind CSS                      │
│  - Axios                             │
└──────────────────────────────────────┘
            │
            ▼
┌──────────────────────────────────────┐
│  Application Layer                   │
│  - Express.js                        │
│  - REST API                          │
│  - Request validation                │
└──────────────────────────────────────┘
            │
            ▼
┌──────────────────────────────────────┐
│  AI Processing Layer                 │
│  - Python Flask                      │
│  - Medical query filtering           │
│  - Gemini AI integration             │
└──────────────────────────────────────┘
            │
            ▼
┌──────────────────────────────────────┐
│  External AI Service                 │
│  - Google Gemini API                 │
│  - Natural Language Processing       │
└──────────────────────────────────────┘


PORTS & URLs:
────────────

Development Environment:
├── Frontend:    http://localhost:3000
├── Backend:     http://localhost:5000
└── AI Service:  http://localhost:8000


DEPLOYMENT NOTES:
────────────────

Production would need:
├── Frontend → Vercel/Netlify
├── Backend → Heroku/Railway
├── AI Service → PythonAnywhere/Render
└── Environment variables in hosting platform
```
