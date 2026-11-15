from ai_service import ask_gemini


def generate_documentation(code: str):
    if not code or not code.strip():
        return "Please provide Python code to document."

    prompt = f"""
You are an expert Python documentation writer.

Generate clear documentation for the following Python code:

{code}

Include:

1. Overview
2. Functions and their purpose
3. Parameters
4. Return values
5. Important logic
6. Errors or exceptions
7. Example usage

IMPORTANT REQUIREMENTS:
- Use simple, understandable language.
- Explain what the code does.
- Do not modify the original code.
- Do not execute the code.
- Clearly identify functions and parameters.
- Mention important edge cases when visible in the code.
- Format the documentation using clear headings and bullet points.
"""

    return ask_gemini(prompt)