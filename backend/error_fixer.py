from ai_service import ask_gemini


def fix_code(code: str, error: str):
    prompt = f"""
You are an expert Python debugging engineer.

Fix the following Python code.

CODE:
{code}

ERROR:
{error}

Return ONLY the corrected Python code.
Do not use Markdown code fences.
Do not provide explanations.
"""

    print("Sending debugging request to Gemini...")

    fixed_code = ask_gemini(prompt)

    print("Gemini response received.")

    return fixed_code.strip()