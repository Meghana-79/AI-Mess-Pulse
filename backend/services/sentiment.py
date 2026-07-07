import os
import json
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_sentiment(comment):

    prompt = f"""
You are an AI assistant for a hostel mess.

Analyze the feedback below.

Feedback:
{comment}

Return ONLY valid JSON in this format:

{{
    "sentiment": "Positive | Neutral | Negative",
    "severity": "Low | Medium | High",
    "category": "Food Quality | Hygiene | Service | Other",
    "summary": "One sentence summary"
}}
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    # Remove markdown code fences if Gemini returns them
    text = text.replace("```json", "").replace("```", "").strip()

    return json.loads(text)