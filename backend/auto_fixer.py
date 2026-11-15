from test_generator import generate_tests
from test_runner import run_tests
from error_fixer import fix_code


def auto_fix_code(code: str, max_attempts: int = 3):

    current_code = code
    tests = ""

    # Generate tests for the code
    try:
        tests = generate_tests(current_code)
    except Exception as e:
        return {
            "status": "error",
            "attempts": 0,
            "code": current_code,
            "output": "",
            "error": f"Test generation failed: {str(e)}"
        }

    for attempt in range(1, max_attempts + 1):

        # Run generated tests
        result = run_tests(
            current_code,
            tests
        )

        # Tests passed
        if result["status"] == "passed":

            return {
                "status": "success",
                "attempts": attempt,
                "code": current_code,
                "output": result["output"],
                "error": ""
            }

        # Tests failed
        error_message = result.get("error", "")

        # Ask AI to fix the code
        try:
            current_code = fix_code(
                current_code,
                error_message
            )
        except Exception as e:

            return {
                "status": "error",
                "attempts": attempt,
                "code": current_code,
                "output": result.get("output", ""),
                "error": str(e)
            }

    return {
        "status": "failed",
        "attempts": max_attempts,
        "code": current_code,
        "output": "",
        "error": "Unable to fix the code after maximum attempts."
    }