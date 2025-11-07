# 🚀 Getting Started with eSathi in 5 Minutes

## 🎯 What You're About to Build

A fully functional AI medical chatbot that:
- Answers medical questions using Google Gemini AI
- Provides first aid guidance step-by-step
- Helps book appointments
- Restricts responses to medical domain only
- Features a professional medical-themed UI

---

## ⚡ Super Quick Start (3 Commands)

```bash
# 1. Run setup (one-time)
setup.bat

# 2. Add your Gemini API key to: ai-service\.env
# Get key from: https://makersuite.google.com/app/apikey

# 3. Start the app
start-app.bat
```

**Then open:** http://localhost:3000

---

## 📖 Detailed Step-by-Step Guide

### Step 1: Get Your Gemini API Key (2 minutes)

1. Go to: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Click **"Create API key in new project"**
5. **Copy** the generated key (starts with `AIza...`)

✅ You now have your API key!

---

### Step 2: Install Dependencies (5 minutes)

**Option A: Automated (Recommended)**
```bash
setup.bat
```
Wait for installation to complete (~5 minutes)

**Option B: Manual**
```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install

# AI Service
cd ../ai-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

✅ All dependencies installed!

---

### Step 3: Configure API Key (1 minute)

1. Navigate to: `ai-service` folder
2. Create a new file called: `.env`
3. Add this line (replace with your actual key):
   ```
   GEMINI_API_KEY=AIzaSyC-YourActualKeyHere
   ```
4. Save the file

**Test it:**
```bash
cd ai-service
venv\Scripts\activate
python test_config.py
```

You should see: ✅ SUCCESS! Your Gemini API is working correctly!

---

### Step 4: Start the Application (30 seconds)

**Option A: Automated (Windows)**
```bash
start-app.bat
```
Three terminal windows will open automatically.

**Option B: Manual (3 terminals)**

Terminal 1 - AI Service:
```bash
cd ai-service
venv\Scripts\activate
python app.py
```
Should show: `🤖 Starting eSathi AI Service...`

Terminal 2 - Backend:
```bash
cd server
npm start
```
Should show: `✅ eSathi Express server running on port 5000`

Terminal 3 - Frontend:
```bash
cd client
npm run dev
```
Should show: `Local: http://localhost:3000`

✅ All services running!

---

### Step 5: Test the Chatbot (2 minutes)

1. Open browser: **http://localhost:3000**
2. You should see eSathi welcome screen
3. Try these queries:

**Medical Query (Should Work) ✅**
```
I need first aid for a burn
```
Expected: Step-by-step first aid instructions

**Non-Medical Query (Should Redirect) ❌**
```
What's the weather today?
```
Expected: "I can only help with healthcare questions..."

**Appointment Booking ✅**
```
How do I book an appointment?
```
Expected: Booking guidance

✅ Chatbot is working!

---

## 🎨 What You'll See

### Homepage
- Clean medical-themed interface (teal/blue colors)
- eSathi logo and "Online" indicator
- Welcome message explaining bot capabilities
- 4 quick action buttons
- Chat input field

### Chat Interface
- User messages: Right side, teal background
- Bot messages: Left side, white background
- Typing indicator (animated dots)
- Auto-scrolling messages
- Medical disclaimer on health advice

---

## 🧪 Testing Checklist

### ✅ Try These Medical Queries:
- "How do I book an appointment?"
- "I have a fever, what should I do?"
- "First aid for cuts and wounds"
- "What are symptoms of diabetes?"
- "How to use the EUpchaar app?"

### ❌ Try These Non-Medical Queries:
- "What's the weather?"
- "Tell me a joke"
- "Who is the president?"

Bot should politely redirect to medical questions.

---

## 🎯 Project Structure at a Glance

```
EUpchaar-eSathi-Chatbot/
│
├── 📱 client/          → React frontend (localhost:3000)
├── 🔧 server/          → Express backend (localhost:5000)
├── 🤖 ai-service/      → Python AI (localhost:8000)
│
├── 📖 README.md        → Full documentation
├── ⚡ QUICK-START.md   → Quick reference
├── 📋 SETUP-CHECKLIST.md → Detailed checklist
├── 🏗️ ARCHITECTURE.md  → System design
└── 📊 PROJECT-SUMMARY.md → Complete overview
```

---

## 💡 Pro Tips

### Development Tips:
1. Keep all three terminals open while developing
2. Changes to React code auto-reload
3. Backend/AI changes need service restart
4. Check browser console (F12) for errors

### Testing Tips:
1. Start with medical queries to verify AI works
2. Test non-medical queries to verify filtering
3. Try asking follow-up questions
4. Test quick action buttons
5. Check mobile responsive (resize browser)

### Portfolio Tips:
1. Take screenshots of chat interface
2. Show both medical and redirected queries
3. Highlight the medical theme
4. Mention AI integration in resume
5. Emphasize full-stack MERN development

---

## 🐛 Common Issues & Quick Fixes

| Problem | Quick Fix |
|---------|-----------|
| "Port already in use" | Close other apps, or change port in config |
| "AI service unavailable" | Start Python Flask server (step 4) |
| "API key not found" | Create `.env` file with your key (step 3) |
| "Module not found" | Run installation again (step 2) |
| Bot not responding | Check all 3 services are running |

---

## 📚 Need More Help?

Check these files in order:
1. **QUICK-START.md** - Quick reference
2. **SETUP-CHECKLIST.md** - Detailed checklist
3. **README.md** - Complete documentation
4. **ARCHITECTURE.md** - System design
5. **PROJECT-SUMMARY.md** - Full overview

---

## 🎉 Success Indicators

You know it's working when:
- ✅ Three services running without errors
- ✅ Browser shows chatbot at localhost:3000
- ✅ Bot responds to "How do I book an appointment?"
- ✅ Bot redirects "What's the weather?"
- ✅ Typing indicator shows before response
- ✅ UI looks professional with medical colors
- ✅ No errors in browser console

---

## 🚀 Next Steps After Setup

1. **Test thoroughly** with various medical queries
2. **Take screenshots** for your portfolio
3. **Demo to friends** and gather feedback
4. **Add to resume** as MERN + AI project
5. **Consider enhancements**:
   - User authentication
   - Chat history (MongoDB)
   - More detailed first aid
   - Symptom checker
   - Deployment to cloud

---

## 🎯 Your Journey

```
You Are Here → Setup (5 mins) → Testing (10 mins) → Portfolio Ready! 🎉
               ✅ Installing      📝 Trying queries   📸 Screenshots
               🔑 API key         🧪 Verifying        💼 Resume
               ▶️  Starting       ✨ Polishing        🚀 Deploy
```

---

**Remember**: This is a demo/testing project. The bot provides general information only. Always consult healthcare professionals for medical advice.

**Good luck with your EUpchaar eSathi chatbot!** 🏥✨
