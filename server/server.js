import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'eSathi backend is running' });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message format' });
    }

    // Forward request to Python AI service
    const response = await axios.post(`${AI_SERVICE_URL}/chat`, {
      message: message.trim()
    }, {
      timeout: 30000 // 30 second timeout
    });

    res.json({ reply: response.data.reply });

  } catch (error) {
    console.error('Chat API error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'AI service unavailable. Please ensure the Python AI service is running.' 
      });
    }

    res.status(500).json({ 
      error: 'Failed to process your request. Please try again.' 
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ eSathi Express server running on port ${PORT}`);
  console.log(`📡 AI Service URL: ${AI_SERVICE_URL}`);
});
