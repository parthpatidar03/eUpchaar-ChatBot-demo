# eSathi - EUpchaar Medical Chatbot 🏥

An AI-powered medical assistant chatbot for the EUpchaar telemedicine application. eSathi helps patients with appointment booking, first aid guidance, and medical queries using Google's Gemini AI.

## 🌟 Features

- **Medical Domain Expertise**: Restricted to healthcare and medical queries only
- **Appointment Booking**: Step-by-step guidance for scheduling appointments
- **First Aid Assistance**: Immediate step-by-step first aid instructions
- **App Navigation**: Help users navigate the EUpchaar application
- **Smart Query Filtering**: Automatically redirects non-medical questions
- **Modern UI**: Clean, medical-themed interface built with React and Tailwind CSS

## 🏗️ Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **CORS** enabled for cross-origin requests

### AI Service
- **Python Flask**
- **Google Gemini AI** (gemini-pro model)
- **Medical query validation** and filtering

## 📁 Project Structure

```
EUpchaar-eSathi-Chatbot/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main chatbot UI
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Tailwind styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                 # Express backend
│   ├── server.js          # API routes
│   ├── package.json
│   └── .env.example
│
└── ai-service/            # Python AI service
    ├── app.py             # Flask app with Gemini
    ├── requirements.txt
    └── .env.example
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Python 3.8+
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

### 1️⃣ Clone & Navigate
```bash
cd "C:\Web Dev\Personal Projects\EUpchaar-eSathi-Chatbot"
```

### 2️⃣ Setup Frontend
```bash
cd client
npm install
```

### 3️⃣ Setup Backend
```bash
cd ../server
npm install

# Create .env file
copy .env.example .env
# Edit .env if needed (default ports should work)
```

### 4️⃣ Setup AI Service
```bash
cd ../ai-service

# Create virtual environment (recommended)
python -m venv venv
venv\Scripts\activate    # On Windows

# Install dependencies
pip install -r requirements.txt

# Create .env file and add your Gemini API key
copy .env.example .env
```

**⚠️ IMPORTANT**: Edit `ai-service/.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

## ▶️ Running the Application

You need to run all three services in separate terminals:

### Terminal 1 - AI Service (Python)
```bash
cd ai-service
venv\Scripts\activate    # Activate virtual environment
python app.py
```
✅ Should run on `http://localhost:8000`

### Terminal 2 - Backend (Node.js)
```bash
cd server
npm start
```
✅ Should run on `http://localhost:5000`

### Terminal 3 - Frontend (React)
```bash
cd client
npm run dev
```
✅ Should run on `http://localhost:3000`

### 🌐 Access the Application
Open your browser and go to: **http://localhost:3000**

## 🧪 Testing the Bot

### ✅ Valid Medical Queries (Bot will respond):
- "How do I book an appointment?"
- "I need first aid for a burn"
- "What should I do if I have a fever?"
- "Tell me about diabetes management"
- "How to use the EUpchaar app?"

### ❌ Non-Medical Queries (Bot will redirect):
- "What's the weather today?"
- "Tell me a joke"
- "Who won the cricket match?"
- Bot will politely redirect to ask medical questions

## 🎨 UI Features

- **Medical Theme**: Professional healthcare colors (teal/blue palette)
- **Quick Action Buttons**: Fast access to common queries
- **Typing Indicator**: Shows when bot is thinking
- **Smooth Animations**: Professional user experience
- **Responsive Design**: Works on desktop and mobile
- **Message History**: Full conversation view with scrolling

## 🔒 Security & Best Practices

- ✅ API key stored in `.env` (not committed to git)
- ✅ Input validation on all endpoints
- ✅ CORS properly configured
- ✅ Medical disclaimers on health advice
- ✅ Timeout handling for AI requests
- ✅ Error handling and user-friendly messages

## 📝 Environment Variables

### Server (.env)
```
PORT=5000
AI_SERVICE_URL=http://localhost:8000
```

### AI Service (.env)
```
GEMINI_API_KEY=your_gemini_api_key_here
```

## 🐛 Troubleshooting

### AI Service not responding
- Check if Python Flask server is running on port 8000
- Verify Gemini API key is correctly set in `ai-service/.env`
- Check terminal for error messages

### Frontend can't connect to backend
- Ensure Express server is running on port 5000
- Check Vite proxy configuration in `vite.config.js`

### Port already in use
- Change ports in respective `.env` files
- Update Vite proxy config if backend port changes

## 🚀 Production Deployment Notes

For production deployment:
1. Set `NODE_ENV=production`
2. Use environment variable management service
3. Enable rate limiting
4. Add request logging
5. Use HTTPS for all connections
6. Consider caching frequently asked questions

## 📄 License

This is a test/demonstration project for resume showcasing.

## 👨‍💻 Developer

Built for EUpchaar telemedicine application testing and demonstration purposes.

---

**Note**: This chatbot provides general medical information only. Users should always consult qualified healthcare professionals for proper diagnosis and treatment.
