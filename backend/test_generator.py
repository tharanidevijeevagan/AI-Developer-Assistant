
from ai_service import ask_gemini


def clean_code(text: str):
    text = text.strip()

    if text.startswith("```"):
        lines = text.splitlines()
        lines = lines[1:]

        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]

        text = "\n".join(lines)

    return text.strip()


def generate_tests(code: str):
    prompt = f"""
You are an expert Python testing engineer.

Generate pytest test cases for the following Python application code:

{code}

IMPORTANT REQUIREMENTS:
- Return only valid Python pytest code.
- Do not include Markdown code fences or explanations.
- Do not redefine functions from the application code.
- Import required functions from the module named solution.
- Import pytest when needed.
- Test normal inputs and important edge cases.
- Test invalid inputs only when the code defines how they should behave.
- When an integer input is expected, test both True and False as invalid inputs if the application code rejects Boolean values.
- Do not assume behaviour that is not specified in the code.
- Keep tests simple, independent, and readable.
- Do not modify the original application code.
- Do not use unnecessary external libraries.
"""

    tests = ask_gemini(prompt)

    return clean_code(tests)
