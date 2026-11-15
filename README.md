# AI Developer Assistant

An AI-powered software engineering platform that helps developers generate code, analyze programs, detect errors, create test cases, and automatically fix code using Artificial Intelligence.

## Overview

AI Developer Assistant is a web-based application designed to simplify software development. It combines an AI-powered backend with an interactive frontend to automate common programming tasks.

The platform uses Google Gemini AI to assist developers throughout the coding and testing process.

## Features

- **AI Chat Assistant** – Ask programming questions and receive AI-generated explanations.
- **AI Code Generation** – Generate Python code from natural-language prompts.
- **Code Execution** – Execute Python code and view the output.
- **Code Analyzer** – Analyze code and identify potential issues and improvements.
- **Documentation Generator** – Generate documentation for Python code.
- **Test Case Generator** – Automatically create test cases using AI.
- **Automated Testing** – Execute generated tests and view results.
- **Error Fixer** – Identify and fix programming errors.
- **Auto Fix** – Automatically attempt to correct code and verify the result.
- **Autonomous AI Agent** – Generate code, create tests, execute them, and save task results.
- **Project and Task Management** – Store and retrieve project and task information.

## Technology Stack

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS

### Backend
- Python
- FastAPI
- REST API

### AI and Database
- Google Gemini API
- Supabase
- PostgreSQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- pytest

## Project Structure

```text
AI-Developer-Assistant/
│
├── backend/
│   ├── main.py
│   ├── ai_service.py
│   ├── documentation_generator.py
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tharanidevijeevagan/AI-Developer-Assistant.git
cd AI-Developer-Assistant
```

### 2. Backend Setup

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Create a `.env` file in the project root directory.

Add your own API credentials:

```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Never upload your `.env` file or expose API keys publicly.

### 4. Run the Backend

Open a terminal inside the `backend` directory:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 5. Frontend Setup

Open another terminal inside the `frontend` directory:

```bash
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Application Workflow

1. User submits a programming prompt.
2. The backend communicates with Gemini AI.
3. AI generates or analyzes the requested code.
4. The platform generates test cases when requested.
5. Python code and tests are executed.
6. Errors can be automatically corrected.
7. Project and task information is stored in Supabase.
8. Results are displayed in the frontend.

## Database

Supabase with PostgreSQL is used to store project and task information, including generated code, test cases, execution results, and error-fixing details.

## Author

**Tharani Jeevagan**

GitHub: [@tharanidevijeevagan](https://github.com/tharanidevijeevagan)

---

*AI Developer Assistant – Simplifying software development with Artificial Intelligence.*
