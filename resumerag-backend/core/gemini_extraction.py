"""
gemini_extraction.py

Automatically parses resumes using Gemini 2.5 and updates the Resume model
with structured data.
"""

import json
import re
from django.conf import settings
from .models import Resume
from .resume_extracter import read_pdf, read_doc

from google import genai
from google.genai import types

# Initialize Gemini client
try:
    client = genai.Client(api_key=settings.GEMINI_API_KEY)
except AttributeError:
    client = genai.Client()


def clean_gemini_response(text: str) -> dict:
    """
    Cleans Gemini's response to ensure it's valid JSON.
    - Removes extra text before/after JSON
    - Returns a Python dict
    """
    # Extract the first {...} JSON object from the text
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if not match:
        return {}
    json_str = match.group(0)

    # Parse JSON safely
    try:
        data = json.loads(json_str)
        return data if isinstance(data, dict) else {}
    except json.JSONDecodeError:
        return {}


def extract_resume_fields(resume_instance: Resume):
    """Extract and update structured resume data using Gemini 2.5."""

    file_path = resume_instance.resume_file.path
    text = ""

    # Step 1: Extract text from resume
    if file_path.lower().endswith(".pdf"):
        text = read_pdf(file_path)
    elif file_path.lower().endswith(".docx"):
        text = read_doc(file_path)
    else:
        print("Unsupported file type:", file_path)
        return {}

    if not text.strip():
        print("No text extracted from resume.")
        return {}

    # Step 2: Prompt Gemini for structured extraction
    prompt = (
        "Analyze the following resume text and return a JSON object with these fields:\n"
        "- name\n"
        "- email\n"
        "- phone\n"
        "- address\n"
        "- education\n"
        "- experience_text          # Full experience description; if not mentioned, write 'No experience mentioned'\n"
        "- experience_years         # Number of years of experience; if not mentioned, write 0\n"
        "- skills\n"
        "- projects\n"
        "- achievements\n"
        "- location\n"
        "- linkedin_url\n"
        "- github_url\n"
        "- summary\n\n"
        "Make sure the JSON is properly formatted with all fields present. "
        "Use empty string for text fields if missing, 0 for experience_years.\n\n"
        f"Resume text:\n{text}"
    )

    try:
        # Step 3: Send to Gemini API
        response = client.models.generate_content(
            model="gemini-2.5-pro",  # or "gemini-2.5-flash"
            contents=[prompt],
            config=types.GenerateContentConfig(
                temperature=0.0,
                response_mime_type="application/json",
            )
        )

        # Step 4: Clean and parse Gemini response
        parsed = clean_gemini_response(response.text)

        # Step 5: Save fields to Resume instance
        for field, value in parsed.items():
            if hasattr(resume_instance, field):
                setattr(resume_instance, field, value)

        resume_instance.save()
        print(f"✅ Resume parsed and updated: {resume_instance.name}")
        return parsed

    except Exception as e:
        print(f"❌ Gemini extraction failed: {e}")
        return {}
