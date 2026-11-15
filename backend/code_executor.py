import subprocess
import tempfile
import os



def execute_code(code: str, user_input: str = ""):
    file_path = None

    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            delete=False,
            encoding="utf-8"
        ) as file:
            file.write(code)
            file_path = file.name

        result = subprocess.run(
            ["python", file_path],
            input=user_input,
            capture_output=True,
            text=True,
            timeout=10
        )

        return {
            "status": "success" if result.returncode == 0 else "error",
            "output": result.stdout,
            "error": result.stderr
        }

    except subprocess.TimeoutExpired:
        return {
            "status": "error",
            "output": "",
            "error": "Code execution timed out."
        }

    except Exception as e:
        return {
            "status": "error",
            "output": "",
            "error": str(e)
        }

    finally:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
