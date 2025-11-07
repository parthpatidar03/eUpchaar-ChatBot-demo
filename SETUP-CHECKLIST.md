# ✅ eSathi Setup Checklist

Use this checklist to ensure everything is set up correctly.

## 📋 Pre-Setup Checklist

- [ ] Node.js installed (v18+) - Check with: `node --version`
- [ ] Python installed (3.8+) - Check with: `python --version`
- [ ] npm installed - Check with: `npm --version`
- [ ] Git installed (optional) - Check with: `git --version`

## 🔧 Installation Checklist

### Option A: Automated Setup (Recommended)
- [ ] Navigate to project folder
- [ ] Run `setup.bat`
- [ ] Wait for all dependencies to install
- [ ] Proceed to API Key Setup

### Option B: Manual Setup
- [ ] Open terminal in `client` folder
- [ ] Run `npm install`
- [ ] Open terminal in `server` folder
- [ ] Run `npm install`
- [ ] Open terminal in `ai-service` folder
- [ ] Run `python -m venv venv`
- [ ] Run `venv\Scripts\activate`
- [ ] Run `pip install -r requirements.txt`

## 🔑 API Key Setup Checklist

- [ ] Go to https://makersuite.google.com/app/apikey
- [ ] Sign in with Google account
- [ ] Click "Create API Key"
- [ ] Copy the generated key
- [ ] Navigate to `ai-service` folder
- [ ] Copy `.env.example` to `.env`
- [ ] Open `.env` file in text editor
- [ ] Replace `your_gemini_api_key_here` with your actual key
- [ ] Save the file
- [ ] Run test: `python test_config.py`
- [ ] Verify you see: "✅ SUCCESS! Your Gemini API is working correctly!"

## 🚀 Running the Application Checklist

### Option A: Automated Start (Windows)
- [ ] Run `start-app.bat` from project root
- [ ] Three terminal windows should open
- [ ] Wait 10 seconds for all services to start
- [ ] Open browser to http://localhost:3000
- [ ] See eSathi welcome message

### Option B: Manual Start
Terminal 1 (AI Service):
- [ ] Open terminal in `ai-service` folder
- [ ] Run `venv\Scripts\activate`
- [ ] Run `python app.py`
- [ ] See: "🤖 Starting eSathi AI Service..."
- [ ] See: "Running on http://0.0.0.0:8000"

Terminal 2 (Backend):
- [ ] Open terminal in `server` folder
- [ ] Run `npm start`
- [ ] See: "✅ eSathi Express server running on port 5000"

Terminal 3 (Frontend):
- [ ] Open terminal in `client` folder
- [ ] Run `npm run dev`
- [ ] See: "Local: http://localhost:3000"
- [ ] Open browser to this URL

## 🧪 Testing Checklist

### Basic Functionality
- [ ] Page loads successfully
- [ ] See eSathi header with medical icon
- [ ] See welcome message from bot
- [ ] See "Online" indicator in header
- [ ] See 4 quick action buttons
- [ ] See chat input field at bottom

### Medical Query Tests (Should Work ✅)
- [ ] Type: "How do I book an appointment?"
  - [ ] Bot responds with booking guidance
  
- [ ] Type: "I need first aid for a burn"
  - [ ] Bot responds with step-by-step instructions
  
- [ ] Type: "What are symptoms of fever?"
  - [ ] Bot responds with medical information
  - [ ] See medical disclaimer at end
  
- [ ] Type: "How to use EUpchaar app?"
  - [ ] Bot responds with app guidance

### Non-Medical Query Tests (Should Redirect ❌)
- [ ] Type: "What's the weather today?"
  - [ ] Bot says: "I can only help with healthcare questions..."
  
- [ ] Type: "Tell me a joke"
  - [ ] Bot redirects to medical questions
  
- [ ] Type: "Who won the cricket match?"
  - [ ] Bot redirects to medical questions

### UI/UX Tests
- [ ] Typing shows typing indicator (animated dots)
- [ ] Messages auto-scroll to bottom
- [ ] User messages appear on right (teal background)
- [ ] Bot messages appear on left (white background)
- [ ] Press Enter to send message
- [ ] Click quick action button fills input field
- [ ] Input field clears after sending
- [ ] Messages are readable and well-formatted

## 🐛 Troubleshooting Checklist

### Frontend won't start
- [ ] Check if port 3000 is available
- [ ] Check `npm install` completed successfully
- [ ] Look for errors in terminal
- [ ] Try `npm run build` to check for syntax errors

### Backend won't start
- [ ] Check if port 5000 is available
- [ ] Check `npm install` completed successfully
- [ ] Verify `.env` file exists (optional)
- [ ] Look for errors in terminal

### AI Service won't start
- [ ] Check if port 8000 is available
- [ ] Verify virtual environment is activated
- [ ] Check if `pip install` completed successfully
- [ ] Verify `.env` file exists with API key
- [ ] Run `python test_config.py`
- [ ] Check for Python version (3.8+)

### Bot not responding
- [ ] Check all three services are running
- [ ] Check browser console for errors (F12)
- [ ] Verify AI service terminal shows no errors
- [ ] Check Gemini API key is valid
- [ ] Try restarting AI service

### "AI service unavailable" error
- [ ] Verify Python Flask server is running
- [ ] Check port 8000 is correct
- [ ] Restart AI service
- [ ] Check firewall isn't blocking ports

### "GEMINI_API_KEY not found" error
- [ ] Verify `.env` file exists in `ai-service` folder
- [ ] Check `.env` file contains `GEMINI_API_KEY=...`
- [ ] Ensure no extra spaces in `.env` file
- [ ] Restart AI service after adding key

## 📸 Screenshot Checklist (for Resume/Portfolio)

Capture these screenshots for your portfolio:
- [ ] Full chat interface with welcome message
- [ ] Medical query with detailed response
- [ ] First aid instructions showing step-by-step
- [ ] Non-medical query showing redirect message
- [ ] Quick action buttons
- [ ] Typing indicator in action
- [ ] Mobile responsive view (resize browser)

## 📝 Documentation Checklist

Files to review:
- [ ] README.md - Full documentation
- [ ] QUICK-START.md - Quick reference
- [ ] PROJECT-SUMMARY.md - Complete overview
- [ ] ARCHITECTURE.md - System design
- [ ] This checklist!

## 🎯 Final Verification

- [ ] All three services start without errors
- [ ] Browser shows chatbot at localhost:3000
- [ ] Bot responds to medical questions
- [ ] Bot redirects non-medical questions
- [ ] UI looks professional and polished
- [ ] No console errors in browser
- [ ] Can send multiple messages in conversation
- [ ] Quick actions work
- [ ] Typing indicator appears

## 🎉 Success!

If all items above are checked, congratulations! 🎊

Your eSathi medical chatbot is fully functional and ready for:
- ✅ Testing
- ✅ Demo
- ✅ Resume showcase
- ✅ Portfolio presentation
- ✅ Further development

---

**Next Steps**:
1. Test with various medical queries
2. Take screenshots for portfolio
3. Consider adding MongoDB for chat history
4. Deploy to cloud platforms
5. Add more features (user authentication, etc.)

**Need Help?**
- Check PROJECT-SUMMARY.md for detailed info
- Review ARCHITECTURE.md to understand system
- Read QUICK-START.md for common issues
