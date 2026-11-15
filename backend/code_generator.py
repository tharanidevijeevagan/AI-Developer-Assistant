
from ai_service import ask_gemini


def generate_code(task: str):
    prompt = f"""
You are an expert Python software developer.

Your job is to generate only the application code
for the following task:

{task}

IMPORTANT REQUIREMENTS:
- Return only valid Python application code.
- Do not generate test cases or test functions.
- Do not include unittest or pytest code.
- Do not include a main test runner.
- Do not include explanations or Markdown code fences.
- Use simple, clean, readable Python code.
- Handle common edge cases.
- Reject Boolean values (True and False) when an integer input is expected.
- When validating integer inputs, check isinstance(n, bool) before isinstance(n, int).
- Follow the requirements in the task.
"""

    return ask_gemini(prompt)
