from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ai_service import ask_gemini
from code_generator import generate_code
from code_analyzer import analyze_code
from documentation_generator import generate_documentation
from code_executor import execute_code
from test_generator import generate_tests
from test_runner import run_tests
from error_fixer import fix_code
from auto_fixer import auto_fix_code
from agent_graph import app as agent_app

from database import create_task, get_tasks, get_projects


app = FastAPI(
    title="AI Developer Assistant",
    description="Autonomous Software Engineering Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
    "http://localhost:5176",
    "http://127.0.0.1:5176",
    "https://ai-developer-assistant-frontend.onrender.com",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# =========================
# REQUEST MODELS
# =========================

class PromptRequest(BaseModel):
    prompt: str


class AgentRequest(BaseModel):
    project_id: int
    prompt: str


class CodeRequest(BaseModel):
    code: str
    user_input: str = ""


class ErrorFixRequest(BaseModel):
    code: str
    error: str


# =========================
# HOME
# =========================

@app.get("/")
def home():
    return {
        "message": "AI Developer Assistant is running!",
        "status": "success",
        "version": "1.0.0"
    }


# =========================
# HEALTH
# =========================

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# =========================
# AI ENGINE HEALTH
# =========================

@app.get("/ai-health")
def ai_health():
    try:
        response = ask_gemini(
            "Reply with only the word OK."
        )

        if response and "error" not in str(response).lower():
            return {
                "status": "healthy",
                "ai_engine": "online",
                "message": "Gemini AI is responding."
            }

        return {
            "status": "unavailable",
            "ai_engine": "offline",
            "message": "Gemini AI did not return a valid response."
        }

    except Exception as e:
        return {
            "status": "unavailable",
            "ai_engine": "offline",
            "message": str(e)
        }

# =========================
# ASK AI
# =========================

@app.post("/ask-ai")
def ask_ai(request: PromptRequest):

    response = ask_gemini(request.prompt)

    return {
        "prompt": request.prompt,
        "response": response
    }


# =========================
# GENERATE CODE
# =========================

@app.post("/generate-code")
def generate_code_endpoint(request: CodeRequest):

    try:

        generated = generate_code(request.code)

        return {
            "status": "success",
            "code": generated
        }

    except Exception as e:

        if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):

            return {
                "status": "quota_exceeded",
                "message": "Gemini API quota exceeded. Please try again later."
            }

        return {
            "status": "error",
            "message": str(e),
            "error_type": type(e).__name__
        }
    
# =========================
# ANALYZE CODE
# =========================

@app.post("/analyze-code")
def analyze_code_endpoint(request: CodeRequest):

    try:
        analysis = analyze_code(request.code)

        return {
            "status": "success",
            "analysis": analysis
        }

    except Exception as e:

        if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):
            return {
                "status": "quota_exceeded",
                "message": "Gemini API quota exceeded. Please try again later."
            }

        return {
            "status": "error",
            "message": str(e),
            "error_type": type(e).__name__
        }
# =========================
# DOCUMENTATION GENERATOR
# =========================

@app.post("/generate-documentation")
def generate_documentation_endpoint(request: CodeRequest):

    try:
        documentation = generate_documentation(request.code)

        return {
            "status": "success",
            "documentation": documentation
        }

    except Exception as e:

        if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):
            return {
                "status": "quota_exceeded",
                "message": "Gemini API quota exceeded. Please try again later."
            }

        return {
            "status": "error",
            "message": str(e)
        }
# =========================
# EXECUTE CODE
# =========================

@app.post("/execute-code")
def execute_code_endpoint(request: CodeRequest):

    result = execute_code(
        request.code,
        request.user_input
    )

    return result


# =========================
# GENERATE TESTS
# =========================

@app.post("/generate-tests")
def generate_tests_endpoint(request: CodeRequest):

    tests = generate_tests(request.code)

    return {
        "status": "success",
        "code": request.code,
        "generated_tests": tests
    }


# =========================
# RUN TESTS
# =========================

@app.post("/run-tests")
def run_tests_endpoint(request: dict):

    result = run_tests(
        request["code"],
        request["tests"]
    )

    return result


# =========================
# FIX ERROR
# =========================

@app.post("/fix-error")
def fix_error_endpoint(request: ErrorFixRequest):

    try:

        fixed_code = fix_code(
            request.code,
            request.error
        )

        return {
            "status": "success",
            "original_code": request.code,
            "error": request.error,
            "fixed_code": fixed_code
        }

    except Exception as e:

        if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):

            return {
                "status": "quota_exceeded",
                "message": "Gemini API quota exceeded. Please try again later."
            }

        return {
            "status": "error",
            "message": str(e),
            "error_type": type(e).__name__
        }


# =========================
# AUTO FIX
# =========================

@app.post("/auto-fix")
def auto_fix_endpoint(request: CodeRequest):

    result = auto_fix_code(request.code)

    return result




# =========================
# AI AGENT
# =========================

@app.post("/agent")
def agent_endpoint(request: AgentRequest):
    try:
        print("AGENT: Starting workflow")

        result = agent_app.invoke({
    "project_id": request.project_id,
    "task": request.prompt,
    "code": "",
    "tests": "",
    "result": "",
    "error": "",
    "attempts": 0
})

        print("AGENT: Workflow completed")
        print("AGENT: Result status =", result.get("result"))

        saved_task = create_task(
            project_id=request.project_id,
            task=result["task"],
            generated_code=result["code"],
            generated_tests=result["tests"],
            test_result=result["result"],
            error=result["error"],
            fixed_code=result["code"],
            attempts=result["attempts"]
        )

        print("AGENT: Task saved successfully")

        return {
            "status": result["result"],
            "task": result["task"],
            "code": result["code"],
            "tests": result["tests"],
            "attempts": result["attempts"],
            "error": result["error"],
            "database": "saved",
            "task_id": saved_task[0]["id"]
        }

    except Exception as e:
        error_message = str(e)
        print("AGENT ERROR:", repr(e))

        if (
            "429" in error_message
            or "RESOURCE_EXHAUSTED" in error_message
            or "quota" in error_message.lower()
        ):
            return {
                "status": "quota_exceeded",
                "message": (
                    "Gemini API quota exceeded. "
                    "Please check your Google AI Studio quota "
                    "or wait for it to reset."
                ),
                "retryable": True
            }

        return {
            "status": "error",
            "message": "The Agent workflow failed.",
            "details": error_message,
            "error_type": type(e).__name__
        }

# =========================
# GET TASKS BY PROJECT
# =========================

@app.get("/tasks/{project_id}")
def tasks_endpoint(project_id: int):

    return {
        "project_id": project_id,
        "tasks": get_tasks(project_id)
    }


# =========================
# GET PROJECTS
# =========================

@app.get("/projects")
def projects_endpoint():

    return {
        "status": "success",
        "projects": get_projects()
    }
