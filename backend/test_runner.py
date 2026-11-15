
import subprocess
import tempfile
import os
import sys


def run_tests(code: str, tests: str):
    with tempfile.TemporaryDirectory() as temp_dir:
        solution_file = os.path.join(temp_dir, "solution.py")
        test_file = os.path.join(temp_dir, "test_solution.py")

        with open(solution_file, "w", encoding="utf-8") as f:
            f.write(code)

        with open(test_file, "w", encoding="utf-8") as f:
            f.write(tests)

        try:
            result = subprocess.run(
                [
                    sys.executable,
                    "-m",
                    "pytest",
                    test_file,
                    "-q",
                    "--tb=short",
                ],
                capture_output=True,
                text=True,
                cwd=temp_dir,
                timeout=30,
            )

            output = result.stdout + "\n" + result.stderr

            if result.returncode == 0:
                return {
                    "status": "passed",
                    "output": output,
                    "error": "",
                }

            return {
                "status": "failed",
                "output": output,
                "error": output,
            }

        except subprocess.TimeoutExpired:
            return {
                "status": "error",
                "output": "",
                "error": "Tests timed out after 30 seconds.",
            }

        except Exception as e:
            return {
                "status": "error",
                "output": "",
                "error": str(e),
            }
