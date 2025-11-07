from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv
import re

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    print("⚠️  WARNING: GEMINI_API_KEY not found in .env file")
    print("Please add your Gemini API key to the .env file")
else:
    genai.configure(api_key=GEMINI_API_KEY)

# System prompt for eSathi - Medical domain restriction
SYSTEM_PROMPT = """You are eSathi, a helpful medical assistant chatbot for the EUpchaar telemedicine application.

YOUR ROLE:
- Help patients navigate the EUpchaar app
- Provide appointment booking guidance
- Offer immediate first aid assistance with clear step-by-step instructions
- Answer medical and healthcare-related questions
- Provide general health information and wellness tips

STRICT RULES:
1. ONLY respond to medical, healthcare, health-related, or EUpchaar app-related questions
2. If user asks about non-medical topics (politics, entertainment, sports, general knowledge, etc.), politely redirect them:
   "I'm eSathi, your medical assistant. I can only help with healthcare, medical questions, first aid, and using the EUpchaar app. Please ask me something related to health or medical care."
3. For first aid queries, provide clear numbered steps
4. Always add medical disclaimer when giving health advice
5. Be empathetic, professional, and concise
6. Use simple language that patients can understand
7. For appointment booking, explain the process step-by-step
8. Never diagnose conditions - always recommend consulting a healthcare professional

CAPABILITIES:
✅ Medical information and health queries
✅ First aid guidance (step-by-step)
✅ Appointment booking help
✅ Medication general information (not prescribing)
✅ Symptoms understanding
✅ EUpchaar app navigation
✅ Healthcare tips and wellness

❌ Non-medical topics
❌ Medical diagnosis (refer to doctor)
❌ Prescribing medication
❌ Emergency medical treatment (direct to emergency services)

Always maintain a helpful, caring tone while staying within your medical domain."""

def is_medical_query(message):
    """Check if the query is medical/healthcare related"""
    medical_keywords = [
        # Medical terms
        'medical', 'health', 'doctor', 'medicine', 'medication', 'disease', 'symptom',
        'pain', 'fever', 'cold', 'cough', 'headache', 'stomach', 'treatment', 'cure',
        'hospital', 'clinic', 'appointment', 'first aid', 'injury', 'wound', 'bleeding',
        'burn', 'fracture', 'diabetes', 'blood pressure', 'heart', 'breathing', 'allergy',
        
        # EUpchaar app related
        'eupchaar', 'esathi', 'book', 'appointment', 'app', 'navigate', 'how to use',
        
        # Health & wellness
        'diet', 'nutrition', 'exercise', 'sleep', 'mental health', 'stress', 'anxiety',
        'wellness', 'healthy', 'pregnancy', 'baby', 'child', 'elderly', 'vaccination',
        'test', 'report', 'prescription', 'pharmacy', 'emergency', 'ambulance',
        
        # Body parts & systems
        'chest', 'lungs', 'kidney', 'liver', 'brain', 'bone', 'muscle', 'skin',
        'eye', 'ear', 'nose', 'throat', 'tooth', 'dental'
    ]
    
    message_lower = message.lower()
    
    # Check for medical keywords
    for keyword in medical_keywords:
        if keyword in message_lower:
            return True
    
    # Check for common medical question patterns
    medical_patterns = [
        r'how (to|do i|can i).*(doctor|appointment|medicine|treatment|health)',
        r'what (is|are).*(symptom|disease|condition|medicine|treatment)',
        r'(my|i have|experiencing).*(pain|fever|symptom|problem|issue)',
        r'first aid for',
        r'how to treat',
        r'is it normal',
    ]
    
    for pattern in medical_patterns:
        if re.search(pattern, message_lower):
            return True
    
    return False

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'eSathi AI Service',
        'gemini_configured': bool(GEMINI_API_KEY)
    })

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({'error': 'Message is required'}), 400
        
        # Check if Gemini API is configured
        if not GEMINI_API_KEY:
            return jsonify({
                'reply': '⚠️ I apologize, but the AI service is not properly configured. Please contact the administrator to set up the Gemini API key.'
            }), 200
        
        # Check if query is medical-related
        if not is_medical_query(user_message):
            redirect_message = (
                "I'm eSathi, your medical assistant for EUpchaar. 🏥\n\n"
                "I can only help with:\n"
                "• Medical and healthcare questions\n"
                "• Booking appointments\n"
                "• First aid guidance\n"
                "• Using the EUpchaar app\n\n"
                "Please ask me something related to health or medical care!"
            )
            return jsonify({'reply': redirect_message})
        
        # Generate response using Gemini
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        
        # Combine system prompt with user message
        full_prompt = f"{SYSTEM_PROMPT}\n\nUser Query: {user_message}\n\neSathi Response:"
        
        response = model.generate_content(full_prompt)
        bot_reply = response.text.strip()
        
        # Add medical disclaimer for health advice
        if any(word in user_message.lower() for word in ['symptom', 'pain', 'disease', 'condition', 'treat']):
            bot_reply += "\n\n⚕️ *Medical Disclaimer: This information is for general knowledge only. Please consult a qualified healthcare professional for proper diagnosis and treatment.*"
        
        return jsonify({'reply': bot_reply})
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        return jsonify({
            'reply': '⚠️ I encountered a technical issue. Please try again or contact support if the problem persists.'
        }), 500

if __name__ == '__main__':
    print("🤖 Starting eSathi AI Service...")
    print(f"✅ Gemini API configured: {bool(GEMINI_API_KEY)}")
    app.run(host='0.0.0.0', port=8000, debug=True)
