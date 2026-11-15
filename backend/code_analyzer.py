
from ai_service import ask_gemini


def analyze_code(code: str):

    if not code or not code.strip():
        return "Please provide Python code to analyze."

    prompt = f"""
You are an expert Python code reviewer.

Analyze the following Python code:

{code}

Review the code for:

1. Syntax errors
2. Logical errors
3. Runtime errors
4. Bugs and potential issues
5. Code quality
6. Performance improvements
7. Best practices

IMPORTANT REQUIREMENTS:
- Explain each issue clearly.
- Identify the affected line when possible.
- Explain why the issue occurs.
- Suggest how to fix it.
- If no issues are found, clearly say so.
- Do not execute the code.
- Do not modify the original code.
- Use simple, understandable language.
- Return a well-organized analysis.
"""

    return ask_gemini(prompt)
