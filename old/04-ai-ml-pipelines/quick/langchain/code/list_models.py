import os
import sys

def main():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("Error: GEMINI_API_KEY environment variable is not set in this terminal session.")
        print("Please set it using: $env:GEMINI_API_KEY='your_key' (PowerShell) or set GEMINI_API_KEY=your_key (CMD)")
        return
        
    print(f"API Key found (length: {len(api_key)}). Listing available models for content generation...")
    
    try:
        import google.generativeai as genai
    except ImportError:
        print("Error: 'google-generativeai' package is not installed. Please run: .\\env\\Scripts\\pip install google-generativeai")
        return
        
    try:
        genai.configure(api_key=api_key)
        models = list(genai.list_models())
        print("\nAvailable models on your API key:")
        found_any = False
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                print(f"  - {m.name}")
                found_any = True
        if not found_any:
            print("  (No models support content generation for this API key.)")
    except Exception as e:
        print(f"\nError contacting Google API: {e}")
        print("\nThis usually means:")
        print("1. Your API key might be incorrect, inactive, or typed wrong.")
        print("2. Your key belongs to a different service (e.g., Vertex AI or OpenAI instead of Google AI Studio).")

if __name__ == "__main__":
    main()
