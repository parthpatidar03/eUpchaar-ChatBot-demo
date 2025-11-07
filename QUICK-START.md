# eSathi Quick Reference Guide

## 🚀 Quick Start (3 Simple Steps)

### Option 1: Automated Setup (Recommended)
```bash
# Run this once to install everything
setup.bat

# Then add your Gemini API key to ai-service\.env
# Finally, start the app:
start-app.bat
```

### Option 2: Manual Setup
See README.md for detailed manual setup instructions.

## 📋 Testing Checklist

### ✅ Medical Queries (Should Work)
- [ ] "How do I book an appointment?"
- [ ] "I need first aid for a minor burn"  
- [ ] "What are the symptoms of fever?"
- [ ] "How to navigate the EUpchaar app?"
- [ ] "Tell me about diabetes"
- [ ] "I have a headache, what should I do?"
- [ ] "First aid for cuts and wounds"
- [ ] "What medications help with cold?"

### ❌ Non-Medical Queries (Should Redirect)
- [ ] "What's the weather?"
- [ ] "Tell me a joke"
- [ ] "Who is the president?"
- [ ] "Latest cricket score"

Expected: Bot says "I can only help with healthcare questions..."

## 🔧 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| "AI service unavailable" | Start Python Flask server (port 8000) |
| "GEMINI_API_KEY not found" | Add API key to `ai-service/.env` file |
| Port already in use | Change ports in `.env` files |
| npm command not found | Install Node.js |
| python command not found | Install Python 3.8+ |

## 📝 File Locations

```
Config Files:
├── server/.env          → Backend config
└── ai-service/.env      → Gemini API key (IMPORTANT!)

Start Files:
├── setup.bat            → One-time setup
└── start-app.bat        → Start all services

Documentation:
└── README.md            → Full documentation
```

## 🌐 Default Ports

- Frontend: http://localhost:3000
- Backend: http://localhost:5000  
- AI Service: http://localhost:8000

## 🎯 Key Features to Demo

1. **Medical Query Handling**: Ask health questions
2. **Domain Restriction**: Try non-medical topics
3. **First Aid**: Request step-by-step guidance
4. **Quick Actions**: Use the 4 quick buttons
5. **Typing Indicator**: Notice the animated dots
6. **Responsive UI**: Professional medical theme

## 📞 Getting Gemini API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key
4. Paste in `ai-service/.env`:
   ```
   GEMINI_API_KEY=your_key_here
   ```

## 💡 Resume Talking Points

- Full-stack MERN application
- Python AI integration with Google Gemini
- Domain-specific chatbot with smart filtering
- Modern React UI with Tailwind CSS
- RESTful API architecture
- Healthcare-focused UX design
- Production-ready error handling

---

**Built for**: EUpchaar Telemedicine Platform  
**Purpose**: Testing & Resume Showcase  
**Status**: Demo/Portfolio Project
