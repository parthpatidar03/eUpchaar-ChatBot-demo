"""
Test script for eSathi AI Service
Run this to verify your Gemini API key works
"""
import os
import sys
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def test_gemini_connection():
    """Test if Gemini API key is configured and working"""
    print("🔍 Testing Gemini API Configuration...\n")
    
    # Check if API key exists
    api_key = os.getenv('GEMINI_API_KEY')
    
    if not api_key:
        print("❌ ERROR: GEMINI_API_KEY not found in .env file")
        print("\n📝 To fix this:")
        print("1. Create a .env file in the ai-service folder")
        print("2. Add: GEMINI_API_KEY=your_actual_key_here")
        print("3. Get key from: https://makersuite.google.com/app/apikey")
        return False
    
    if api_key == "your_gemini_api_key_here":
        print("❌ ERROR: Please replace 'your_gemini_api_key_here' with your actual Gemini API key")
        print("\n📝 Get your key from: https://makersuite.google.com/app/apikey")
        return False
    
    print(f"✅ API key found: {api_key[:10]}...{api_key[-5:]}")
    
    # Test API connection
    try:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        
        print("✅ Gemini library imported successfully")
        
        # Try a simple generation
        print("\n🤖 Testing AI response...")
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        response = model.generate_content("Say 'Hello from eSathi!' in one short sentence")
        
        print(f"✅ AI Response: {response.text}")
        print("\n🎉 SUCCESS! Your Gemini API is working correctly!")
        return True
        
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
        print("\n💡 Common issues:")
        print("- Invalid API key")
        print("- Network connection problems")
        print("- Gemini API quota exceeded")
        return False

if __name__ == "__main__":
    print("=" * 50)
    print("eSathi AI Service - Configuration Test")
    print("=" * 50)
    print()
    
    success = test_gemini_connection()
    
    print("\n" + "=" * 50)
    if success:
        print("✅ All checks passed! You can now run the chatbot.")
        print("\nNext step: Run 'python app.py' to start the AI service")
    else:
        print("❌ Please fix the issues above and try again")
    print("=" * 50)
    
    sys.exit(0 if success else 1)
