import { useEffect, useState } from "react";
import "./App.css";

const API = "https://ai-developer-assistant-ud8e.onrender.com";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [systemStatus, setSystemStatus] = useState("Checking...");
  const [aiStatus, setAiStatus] = useState("Checking...");

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [projectId, setProjectId] = useState(2);


  /* ASK AI */
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

   /* GENERATE CODE */
const [codePrompt, setCodePrompt] = useState("");
const [generatedCode, setGeneratedCode] = useState("");
const [codeLoading, setCodeLoading] = useState(false);

/* CODE ANALYZER */
const [analyzerCode, setAnalyzerCode] = useState("");
const [analysisResult, setAnalysisResult] = useState("");
const [analysisLoading, setAnalysisLoading] = useState(false);

/* DOCUMENTATION GENERATOR */
const [documentationCode, setDocumentationCode] = useState("");
const [documentationResult, setDocumentationResult] = useState("");
const [documentationLoading, setDocumentationLoading] = useState(false);
  
/* TESTING */
const [testCode, setTestCode] = useState("");
const [generatedTests, setGeneratedTests] = useState("");
const [testResult, setTestResult] = useState("");
const [testLoading, setTestLoading] = useState(false);


 
  /* EXECUTE CODE */
  const [executeCodeInput, setExecuteCodeInput] = useState("");
  const [executeUserInput, setExecuteUserInput] = useState("");
  const [executionResult, setExecutionResult] = useState("");
  const [executeLoading, setExecuteLoading] = useState(false);


  
  /* FIX ERROR */
  const [fixCodeInput, setFixCodeInput] = useState("");
  const [fixErrorInput, setFixErrorInput] = useState("");
  const [fixedCode, setFixedCode] = useState("");
  const [fixLoading, setFixLoading] = useState(false);



  

  /* =========================
   FIX ERROR
========================= */

async function fixError() {
  if (!fixCodeInput.trim() || !fixErrorInput.trim()) {
    setFixedCode("Please enter both Code and Error Message.");
    return;
  }

  setFixLoading(true);
  setFixedCode("");

  try {
    const response = await fetch(`${API}/fix-error`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: fixCodeInput,
        error: fixErrorInput,
      }),
    });

    const data = await response.json();

    console.log("Fix Error response:", data);

    if (!response.ok) {
      if (Array.isArray(data.detail)) {
        setFixedCode(
          data.detail
            .map((item) => item.msg)
            .join("\n")
        );
      } else {
        setFixedCode(
          data.message ||
          data.detail ||
          `Request failed with status ${response.status}.`
        );
      }

      return;
    }

    if (data.status === "quota_exceeded") {
      setFixedCode(
        data.message ||
        "Gemini API quota exceeded. Please try again later."
      );
      return;
    }

    if (data.status === "success" && data.fixed_code) {
      setFixedCode(data.fixed_code);
      return;
    }

    if (data.fixed_code) {
      setFixedCode(data.fixed_code);
      return;
    }

    if (data.code) {
      setFixedCode(data.code);
      return;
    }

    setFixedCode(
      data.message ||
      "Unable to fix the error."
    );

  } catch (error) {
    console.error("Fix Error failed:", error);

    setFixedCode(
      `Unable to connect to the backend.\n\n${error.message}`
    );
  } finally {
    setFixLoading(false);
  }
}




  /* AUTO FIX */
  const [autoFixCodeInput, setAutoFixCodeInput] = useState("");
  const [autoFixResult, setAutoFixResult] = useState("");
  const [autoFixLoading, setAutoFixLoading] = useState(false);
/* =========================
   AUTO FIX
========================= */

async function autoFixCode() {
  if (!autoFixCodeInput.trim()) {
    setAutoFixResult("Please enter Python code.");
    return;
  }

  setAutoFixLoading(true);
  setAutoFixResult("");

  try {
    const response = await fetch(`${API}/auto-fix`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: autoFixCodeInput,
      }),
    });

    const data = await response.json();

    console.log("Auto Fix response:", data);

    if (!response.ok) {
      setAutoFixResult(
        data.message ||
        data.detail ||
        `Request failed with status ${response.status}.`
      );
      return;
    }

    if (data.status === "success") {
      setAutoFixResult(
        data.code ||
        "Code fixed successfully."
      );
      return;
    }

    if (data.status === "failed") {
      setAutoFixResult(
        data.code ||
        data.error ||
        "Unable to fix the code."
      );
      return;
    }

    if (data.status === "error") {
      setAutoFixResult(
        data.error ||
        data.message ||
        "Auto Fix failed."
      );
      return;
    }

    setAutoFixResult(
      data.code ||
      data.error ||
      data.message ||
      "Unable to fix the code."
    );

  } catch (error) {
    console.error("Auto Fix failed:", error);

    setAutoFixResult(
      `Unable to connect to the backend.\n\n${error.message}`
    );
  } finally {
    setAutoFixLoading(false);
  }
}

  /* AGENT */
  const [agentPrompt, setAgentPrompt] = useState("");
  const [agentResult, setAgentResult] = useState("");
  const [agentLoading, setAgentLoading] = useState(false);

  /* =========================
     BACKEND
  ========================= */

  async function checkBackend() {
    try {
      const response = await fetch(`${API}/health`);

      if (response.ok) {
        setSystemStatus("All services operational");
      } else {
        setSystemStatus("Backend unavailable");
      }
    } catch {
      setSystemStatus("Backend unavailable");
    }
  }



 
async function loadProjects() {
  try {
    const response = await fetch(`${API}/projects`);

    if (!response.ok) {
      throw new Error(`Projects request failed: ${response.status}`);
    }

    const data = await response.json();
    console.log("PROJECTS API DATA:", data);
    setProjects(Array.isArray(data.projects) ? data.projects : []);
  } catch (error) {
    console.error("Projects error:", error);
  }
}

async function loadTasks(id) {
  try {
    const response = await fetch(`${API}/tasks/${id}`);

    if (!response.ok) {
      throw new Error(`Tasks request failed: ${response.status}`);
    }

    const data = await response.json();

    console.log("TASKS API DATA:", data);

    setTasks(Array.isArray(data.tasks) ? data.tasks : []);
  } catch (error) {
    console.error("Tasks error:", error);
  }
}



async function checkAIEngine() {
  try {
    const response = await fetch(`${API}/ai-health`);
    const data = await response.json();

    if (response.ok && data.ai_engine === "online") {
      setAiStatus("Online");
    } else {
      setAiStatus("Offline");
    }
  } catch (error) {
    console.error("AI health check failed:", error);
    setAiStatus("Offline");
  }
}

useEffect(() => {
  checkBackend();
  checkAIEngine();
  loadProjects();
  loadTasks(projectId);
}, []);
 

  /* =========================
     ASK AI
  ========================= */

  async function askAI() {
    if (!prompt.trim()) return;

    setLoading(true);
    setAiResponse("");

    try {
      const response = await fetch(`${API}/ask-ai`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt,
        }),
      });

      const data = await response.json();


      if (data.response) {
        setAiResponse(data.response);
      } else {
        setAiResponse(data.message || "No response received.");
      }
    } catch (error) {
      setAiResponse("Unable to connect to the backend.");
    }

    setLoading(false);
  }
  
  async function executeCode() {
    if (!executeCodeInput.trim()) return;

    setExecuteLoading(true);
    setExecutionResult("");

    try {
      const response = await fetch(`${API}/execute-code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: executeCodeInput,
          user_input: executeUserInput,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Code execution failed"
        );
      }

      setExecutionResult(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Execute Code error:", error);
      setExecutionResult(`Error: ${error.message}`);
    } finally {
      setExecuteLoading(false);
    }
  }


  /* =========================
     GENERATE CODE
  ========================= */

  
async function generateCode() {
  if (!codePrompt.trim()) return;

  setCodeLoading(true);
  setGeneratedCode("");

  try {
    const response = await fetch(`${API}/generate-code`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: codePrompt,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setGeneratedCode(
        data.message ||
        data.detail ||
        `Request failed: ${response.status}`
      );
      return;
    }

    if (data.status === "quota_exceeded") {
      setGeneratedCode(
        data.message || "Gemini API quota exceeded. Try again later."
      );
      return;
    }

    if (data.code) {
      const cleanCode = data.code
        .replace(/^```(?:python)?\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();

      setGeneratedCode(cleanCode);
    } else {
      setGeneratedCode(
        data.message || "Unable to generate code."
      );
    }
  } catch (error) {
    console.error("Generate Code failed:", error);
    setGeneratedCode(
      "Unable to connect to the backend. Check whether FastAPI is running."
    );
  } finally {
    setCodeLoading(false);
  }
}


  /* =========================
     AGENT
  ========================= */

  async function runAgent() {
    if (!agentPrompt.trim()) return;

    setAgentLoading(true);
    setAgentResult("");

    try {
      const response = await fetch(`${API}/agent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          project_id: projectId,
          prompt: agentPrompt,
        }),
      });

      const data = await response.json();

      setAgentResult(
        JSON.stringify(data, null, 2)
      );
    } catch (error) {
      setAgentResult(
        "Unable to connect to the backend."
      );
    }

    setAgentLoading(false);
  }
  


/* =========================
   AI CODE ANALYZER
========================= */

async function analyzeCode() {
  if (!analyzerCode.trim()) {
    setAnalysisResult("Please enter Python code to analyze.");
    return;
  }

  setAnalysisLoading(true);
  setAnalysisResult("");

  try {
    const response = await fetch(`${API}/analyze-code`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: analyzerCode,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setAnalysisResult(
        data.message || data.detail || "Code analysis failed."
      );
      return;
    }

    if (data.status === "quota_exceeded") {
      setAnalysisResult(data.message || "Gemini API quota exceeded.");
      return;
    }

    if (data.status === "success") {
      setAnalysisResult(data.analysis || "No analysis received.");
    } else {
      setAnalysisResult(data.message || "Unable to analyze code.");
    }

  } catch (error) {
    setAnalysisResult(
      `Unable to connect to the backend.\n${error.message}`
    );
  } finally {
    setAnalysisLoading(false);
  }
}


  /* =========================
     TESTING
  ========================= */

  async function generateTests() {
    if (!testCode.trim()) return;

    setTestLoading(true);
    setGeneratedTests("");
    setTestResult("");

    try {
      const response = await fetch(`${API}/generate-tests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: testCode,
        }),
      });

      const data = await response.json();

      if (data.generated_tests) {
        setGeneratedTests(data.generated_tests);
      } else {
        setGeneratedTests(
          data.message || "Unable to generate tests."
        );
      }
    } catch (error) {
      setGeneratedTests(
        "Unable to connect to the backend."
      );
    }

    setTestLoading(false);
  }

  async function runTests() {
    if (!testCode.trim() || !generatedTests.trim()) {
      return;
    }

    setTestLoading(true);
    setTestResult("");

    try {
      const response = await fetch(`${API}/run-tests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: testCode,
          tests: generatedTests,
        }),
      });

      const data = await response.json();

      setTestResult(
        JSON.stringify(data, null, 2)
      );
    } catch (error) {
      setTestResult(
        "Unable to connect to the backend."
      );
    }

    setTestLoading(false);
  }
/* =========================
   AI DOCUMENTATION GENERATOR
========================= */

async function generateDocumentation() {
  if (!documentationCode.trim()) {
    setDocumentationResult(
      "Please enter Python code to generate documentation."
    );
    return;
  }

  setDocumentationLoading(true);
  setDocumentationResult("");

  try {
    const response = await fetch(`${API}/generate-documentation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: documentationCode,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setDocumentationResult(
        data.message || data.detail || "Documentation generation failed."
      );
      return;
    }

    if (data.status === "quota_exceeded") {
      setDocumentationResult(
        data.message || "Gemini API quota exceeded."
      );
      return;
    }

    if (data.status === "success") {
      setDocumentationResult(
        data.documentation || "No documentation received."
      );
    } else {
      setDocumentationResult(
        data.message || "Unable to generate documentation."
      );
    }
  } catch (error) {
    setDocumentationResult(
      `Unable to connect to the backend.\n${error.message}`
    );
  } finally {
    setDocumentationLoading(false);
  }
}

function downloadDocumentation() {
  if (!documentationResult.trim()) return;

  const blob = new Blob([documentationResult], {
    type: "text/markdown",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "code-documentation.md";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadDocumentationPDF() {
  if (!documentationResult.trim()) return;

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Please allow pop-ups to export the PDF.");
    return;
  }

  const safeContent = documentationResult.replace(
    /[&<>"']/g,
    (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]
  );

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Code Documentation</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 30px;
            line-height: 1.6;
          }

          h1 {
            color: #333;
          }

          pre {
            white-space: pre-wrap;
            overflow-wrap: break-word;
            font-family: Arial, sans-serif;
          }
        </style>
      </head>
      <body>
        <h1>Code Documentation</h1>
        <pre>${safeContent}</pre>
      </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}

  /* =========================
     NAVIGATION
  ========================= */

  function handleNavigation(page) {
    setActivePage(page);

    if (page === "Projects") {
      loadProjects();
    }

    if (page === "Tasks") {
      loadTasks(projectId);
    }
  }

  return (
    <div className="app">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-icon">
            AI
          </div>

          <div>
            <h2>DevAssist</h2>
            <span>AI Developer Platform</span>
          </div>

        </div>

        <div className="menu-section">

          <p className="menu-title">
            MAIN
          </p>

          <button
            className={
              activePage === "Dashboard"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Dashboard")
            }
          >
            ▦
            <span>Dashboard</span>
          </button>

          <button
            className={
              activePage === "Ask AI"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Ask AI")
            }
          >
            ✦
            <span>Ask AI</span>
          </button>

          <button
            className={
              activePage === "Generate Code"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Generate Code")
            }
          >
            &lt;/&gt;
            <span>Generate Code</span>
          </button>
                    <button
            className={
              activePage === "Code Analyzer"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Code Analyzer")
            }
          >
            🔍
            <span>Code Analyzer</span>
          </button>
        
<button
  className={
    activePage === "Testing"
      ? "menu-item active"
      : "menu-item"
  }
  onClick={() => handleNavigation("Testing")}
>
  🧪
  <span>Testing</span>
</button>

          <button
            className={
              activePage === "Execute Code"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Execute Code")
            }
          >
            ▶
            <span>Execute Code</span>
          </button>

          <button
            className={
              activePage === "Fix Error"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Fix Error")
            }
          >
            ⚠
            <span>Fix Error</span>
          </button>

          <button
            className={
              activePage === "Auto Fix"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Auto Fix")
            }
          >
            🔧
            <span>Auto Fix</span>
          </button>

          <button
            className={
              activePage === "Agent"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Agent")
            }
          >
            🤖
            <span>Agent</span>
          </button>
          <button
            className={
              activePage === "Documentation"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Documentation")
            }
          >
            📄
            <span>Documentation</span>
          </button>

        </div>

        <div className="menu-section">

          <p className="menu-title">
            WORKSPACE
          </p>

          <button
            className={
              activePage === "Projects"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Projects")
            }
          >
            ▣
            <span>Projects</span>
          </button>

          <button
            className={
              activePage === "Tasks"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Tasks")
            }
          >
            ☷
            <span>Tasks</span>
          </button>

          <button
            className={
              activePage === "Activity"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              handleNavigation("Activity")
            }
          >
            ◉
            <span>Activity</span>
          </button>

        </div>

        <div className="sidebar-bottom">

          <div className="system-status">

            <span className="status-dot"></span>

            <div>
              <strong>System Online</strong>
              <small>{systemStatus}</small>
            </div>

          </div>

        </div>

      </aside>


      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="main-content">

        <header className="topbar">

          <div>
            <h1>{activePage}</h1>

            <p>
              AI-powered software engineering workspace
            </p>
          </div>

          <button
            className="ask-ai-button"
            onClick={() =>
              handleNavigation("Ask AI")
            }
          >
            ✦ Ask AI
          </button>

        </header>

        {/* =========================
            DASHBOARD
        ========================= */}

        {activePage === "Dashboard" && (
          <section>

            <div className="stats-grid">

              <div className="stat-card">

                <span className="stat-icon">
                  ▣
                </span>

                <div>
                  <p>Projects</p>
                  <h2>{projects.length}</h2>
                </div>

              </div>

              <div className="stat-card">

                <span className="stat-icon">
                  ☷
                </span>

                <div>
                  <p>Tasks</p>
                  <h2>{tasks.length}</h2>
                </div>

              </div>

             <div className="stat-card">
  <span className="stat-icon">
    ✓
  </span>

  <div>
    <p>Backend</p>
    <h2>
      {systemStatus === "All services operational"
        ? "Online"
        : systemStatus === "Checking..."
        ? "Checking..."
        : "Offline"}
    </h2>
  </div>
</div>

              
<div className="stat-card">
  <span className="stat-icon">⚡</span>
  <div>
    <p>AI Engine</p>
    <h2>{aiStatus}</h2>
  </div>
</div>


            </div>

            <div className="dashboard-grid">

              <div className="panel">

                <div className="panel-header">

                  <div>

                    <h3>
                      AI Developer Assistant
                    </h3>

                    <p>
                      Autonomous software engineering
                      platform
                    </p>

                  </div>

                </div>

                <div className="feature-list">

                  <div className="feature">

                    <span>✦</span>

                    <div>

                      <strong>
                        AI Code Generation
                      </strong>

                      <p>
                        Generate code from natural
                        language.
                      </p>

                    </div>

                  </div>

                  <div className="feature">

                    <span>✓</span>

                    <div>

                      <strong>
                        Automated Testing
                      </strong>

                      <p>
                        Generate and execute tests
                        automatically.
                      </p>

                    </div>

                  </div>

                  <div className="feature">

                    <span>🔧</span>

                    <div>

                      <strong>
                        Automatic Error Fixing
                      </strong>

                      <p>
                        Detect and fix code errors
                        automatically.
                      </p>

                    </div>

                  </div>

                  <div className="feature">

                    <span>🤖</span>

                    <div>

                      <strong>
                        Autonomous Agent
                      </strong>

                      <p>
                        Let the AI agent manage
                        development tasks.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

              <div className="panel">

                <div className="panel-header">

                  <div>

                    <h3>
                      Quick Actions
                    </h3>

                    <p>
                      Start working with your AI
                      assistant
                    </p>

                  </div>

                </div>

                <div className="quick-actions">

                  <button
                    className="quick-action-card"
                    onClick={() =>
                      handleNavigation("Ask AI")
                    }
                  >

                    <div className="action-icon ai-icon">
                      ✦
                    </div>

                    <div className="action-content">

                      <strong>
                        Ask AI
                      </strong>

                      <span>
                        Ask anything about your code
                      </span>

                    </div>

                    <div className="action-arrow">
                      →
                    </div>

                  </button>

                  <button
                    className="quick-action-card"
                    onClick={() =>
                      handleNavigation("Generate Code")
                    }
                  >

                    <div className="action-icon ai-icon">
                      &lt;/&gt;
                    </div>

                    <div className="action-content">

                      <strong>
                        Generate Code
                      </strong>

                      <span>
                        Create code from a prompt
                      </span>

                    </div>

                    <div className="action-arrow">
                      →
                    </div>

                  </button>

                  <button
                    className="quick-action-card"
                    onClick={() =>
                      handleNavigation("Auto Fix")
                    }
                  >

                    <div className="action-icon ai-icon">
                      🔧
                    </div>

                    <div className="action-content">

                      <strong>
                        Auto Fix
                      </strong>

                      <span>
                        Automatically fix your code
                      </span>

                    </div>

                    <div className="action-arrow">
                      →
                    </div>

                  </button>

                </div>

              </div>

            </div>

          </section>
        )}

        {/* =========================
            PROJECTS
        ========================= */}

        {activePage === "Projects" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>Projects</h3>

                <p>
                  Projects stored in your database
                </p>

              </div>

            </div>

            {projects.length === 0 ? (

              <p className="empty-message">
                No projects found.
              </p>

            ) : (

              <div className="project-list">

                {projects.map((project) => (

                  <div
                    className="project-card"
                    key={project.id}
                  >

                    <div>

                      <h3>
                        {project.name}
                      </h3>

                      <p>
                        {
                          project.description ||
                          "No description"
                        }
                      </p>

                    </div>

                    <span className="project-id">
                      ID: {project.id}
                    </span>

                  </div>

                ))}

              </div>

            )}

          </section>
        )}

       
{/* =========================
    TASKS
========================= */}

{activePage === "Tasks" && (
  <section className="panel page-panel">

    <div className="panel-header">
      <div>
        <h3>Tasks</h3>
        <p>Tasks for project {projectId}</p>
      </div>

      <button
        className="small-button"
        onClick={() => loadTasks(projectId)}
      >
        Refresh
      </button>
    </div>

    {tasks.length === 0 ? (
      <p className="empty-message">
        No tasks found.
      </p>
    ) : (
      <div className="task-list">

        {tasks.map((task) => (
          <div className="task-card" key={task.id}>

            <div>
              <h3>{task.task}</h3>

              <p>
                Status: {task.test_result || "Pending"}
              </p>

              <button
                className="small-button"
                onClick={() =>
                  setExpandedTaskId(
                    expandedTaskId === task.id ? null : task.id
                  )
                }
              >
                {expandedTaskId === task.id
                  ? "Hide Details"
                  : "View Details"}
              </button>
            </div>

            <span className="task-id">
              #{task.id}
            </span>

            {expandedTaskId === task.id && (
              <div className="task-details">

                <h4>Generated Python Code</h4>
                <pre>
                  {task.generated_code || "No code available."}
                </pre>

                <h4>Generated Test Cases</h4>
                <pre>
                  {task.generated_tests || "No tests available."}
                </pre>

                <h4>Test Execution Result</h4>
                <pre>
                  {task.test_result || "No result available."}
                </pre>

                <h4>Error Details</h4>
                <pre>
                  {task.error || "No errors recorded."}
                </pre>

                <h4>Fixed Code</h4>
                <pre>
                  {task.fixed_code || "No fixed code available."}
                </pre>

                <p>
                  <strong>Automatic Fix Attempts:</strong>{" "}
                  {task.attempts ?? 0}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {task.created_at
                    ? new Date(task.created_at).toLocaleString()
                    : "Not available"}
                </p>

              </div>
            )}

          </div>
        ))}

      </div>
    )}

  </section>
)}


        {/* =========================
            ASK AI
        ========================= */}

        {activePage === "Ask AI" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>Ask AI</h3>

                <p>
                  Ask the AI Developer Assistant
                  anything
                </p>

              </div>

            </div>

            <textarea
              className="ai-input"
              placeholder="Example: Explain how FastAPI works..."
              value={prompt}
              onChange={(e) =>
                setPrompt(e.target.value)
              }
            />

            <button
              className="primary-button"
              onClick={askAI}
              disabled={loading}
            >
              {loading
                ? "Thinking..."
                : "Ask AI"}
            </button>

            {aiResponse && (

              <div className="ai-response">

                <h3>
                  AI Response
                </h3>

                <p>
                  {aiResponse}
                </p>

              </div>

            )}

          </section>
        )}

        {/* =========================
            GENERATE CODE
        ========================= */}

        {activePage === "Generate Code" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Generate Code
                </h3>

                <p>
                  Generate code using natural
                  language
                </p>

              </div>

            </div>

            <label className="testing-label">
              Describe what you want to build
            </label>

            <textarea
              className="ai-input"
              placeholder={`Example:
Create a Python function that checks whether a number is prime.`}
              value={codePrompt}
              onChange={(e) =>
                setCodePrompt(e.target.value)
              }
            />

            <button
              className="primary-button"
              onClick={generateCode}
              disabled={
                codeLoading ||
                !codePrompt.trim()
              }
            >
              {codeLoading
                ? "Generating..."
                : "Generate Code"}
            </button>

            {generatedCode && (

              <div className="testing-section">

                <label className="testing-label">
                  Generated Code
                </label>

                <textarea
                  className="ai-input testing-code-input"
                  value={generatedCode}
                  onChange={(e) =>
                    setGeneratedCode(
                      e.target.value
                    )
                  }
                />

                <button
  className="small-button"
  onClick={() => {
    setExecuteCodeInput(generatedCode);
    setActivePage("Execute Code");
  }}
>
  Use in Execute Code
</button>

              </div>

            )}

          </section>
        )}
        {/* =========================
            AI CODE ANALYZER
        ========================= */}

        {activePage === "Code Analyzer" && (
          <section className="panel page-panel">

            <div className="panel-header">
              <div>
                <h3>AI Code Analyzer</h3>
                <p>
                  Analyze Python code for bugs, errors,
                  quality, and improvements.
                </p>
              </div>
            </div>

            <label className="testing-label">
              Python Code
            </label>

            <textarea
              className="ai-input testing-code-input"
              placeholder="Paste your Python code here..."
              value={analyzerCode}
              onChange={(e) =>
                setAnalyzerCode(e.target.value)
              }
              rows={12}
            />

            <button
              className="primary-button"
              onClick={analyzeCode}
              disabled={
                analysisLoading ||
                !analyzerCode.trim()
              }
            >
              {analysisLoading
                ? "Analyzing..."
                : "Analyze Code"}
            </button>

            {analysisResult && (
              <div className="ai-response testing-result">
                <h3>Analysis Result</h3>
                <pre>{analysisResult}</pre>
              </div>
            )}

          </section>
        )}

       {/* =========================
    DOCUMENTATION GENERATOR
========================= */}

{activePage === "Documentation" && (
  <section className="panel page-panel">

    <div className="panel-header">
      <div>
        <h3>Documentation Generator</h3>
        <p>Generate clear documentation for your Python code.</p>
      </div>
    </div>

    <label className="testing-label">
      Python Code
    </label>

    <textarea
      className="ai-input testing-code-input"
      placeholder="Paste your Python code here..."
      value={documentationCode}
      onChange={(e) => setDocumentationCode(e.target.value)}
      rows={12}
    />

    <button
      className="primary-button"
      onClick={generateDocumentation}
      disabled={documentationLoading || !documentationCode.trim()}
    >
      {documentationLoading
        ? "Generating Documentation..."
        : "Generate Documentation"}
    </button>

    {documentationResult && (
      <div className="ai-response testing-result">
        <h3>Generated Documentation</h3>

        <pre>{documentationResult}</pre>

        <button
          className="small-button"
          onClick={downloadDocumentation}
        >
          Download Documentation
        </button>

        <button
          className="small-button"
          onClick={downloadDocumentationPDF}
        >
          Download PDF
        </button>
      </div>
    )}

  </section>
)}
        {/* =========================
            EXECUTE CODE
        ========================= */}

        {activePage === "Execute Code" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Execute Code
                </h3>

                <p>
                  Run Python code through the
                  backend
                </p>

              </div>

            </div>

            <label className="testing-label">
              Python Code
            </label>

            <textarea
              className="ai-input testing-code-input"
              placeholder={`Example:
print(2 + 3)`}
              value={executeCodeInput}
              onChange={(e) =>
                setExecuteCodeInput(
                  e.target.value
                )
              }
            />
            
            <div className="testing-section">
              <label className="testing-label">
                Program Input
              </label>

              <textarea
                className="ai-input"
                placeholder={"Enter input values, one per line.\nExample:\n7"}
                value={executeUserInput}
                onChange={(e) =>
                  setExecuteUserInput(e.target.value)
                }
                rows={3}
              />
            </div>


            <button
              className="primary-button"
              onClick={executeCode}
              disabled={
                executeLoading ||
                !executeCodeInput.trim()
              }
            >
              {executeLoading
                ? "Executing..."
                : "Execute Code"}
            </button>

            {executionResult && (

              <div className="ai-response testing-result">

                <h3>
                  Execution Result
                </h3>

                <pre>
                  {executionResult}
                </pre>

              </div>

            )}

          </section>
        )}

        {/* =========================
            FIX ERROR
        ========================= */}

        {activePage === "Fix Error" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Fix Error
                </h3>

                <p>
                  Give the AI your code and
                  error message
                </p>

              </div>

            </div>

            <div className="testing-section">

              <label className="testing-label">
                Code
              </label>

              <textarea
                className="ai-input testing-code-input"
                placeholder={`Example:
def add(a, b)
    return a + b`}
                value={fixCodeInput}
                onChange={(e) =>
                  setFixCodeInput(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="testing-section">

              <label className="testing-label">
                Error Message
              </label>

              <textarea
                className="ai-input"
                placeholder={`Example:
SyntaxError: invalid syntax`}
                value={fixErrorInput}
                onChange={(e) =>
                  setFixErrorInput(
                    e.target.value
                  )
                }
              />

            </div>

            <button
  className="primary-button"
  onClick={fixError}
>
  {fixLoading
    ? "Fixing..."
    : "Fix Error"}
</button>

            {fixedCode && (

              <div className="testing-section">

                <label className="testing-label">
                  Fixed Code
                </label>

                <textarea
                  className="ai-input testing-code-input"
                  value={fixedCode}
                  onChange={(e) =>
                    setFixedCode(
                      e.target.value
                    )
                  }
                />

 
<button
  type="button"
  className="small-button"
  onClick={() => {
    setExecuteCodeInput(fixedCode);
    setActivePage("Execute Code");
  }}
>
  Use in Execute Code
</button>

              </div>

            )}

          </section>
        )}

        {/* =========================
            AUTO FIX
        ========================= */}

        {activePage === "Auto Fix" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Auto Fix
                </h3>

                <p>
                  Automatically analyze and fix
                  your Python code
                </p>

              </div>

            </div>

            <label className="testing-label">
              Python Code
            </label>

            <textarea
              className="ai-input testing-code-input"
              placeholder={`Example:
def add(a, b)
    return a + b`}
              value={autoFixCodeInput}
              onChange={(e) =>
                setAutoFixCodeInput(
                  e.target.value
                )
              }
            />

            <button
              className="primary-button"
              onClick={autoFixCode}
              disabled={
                autoFixLoading ||
                !autoFixCodeInput.trim()
              }
            >
              {autoFixLoading
                ? "Automatically Fixing..."
                : "Auto Fix Code"}
            </button>

            {autoFixResult && (

              <div className="testing-section">

                <label className="testing-label">
                  Auto Fixed Code / Result
                </label>

                <textarea
                  className="ai-input testing-code-input"
                  value={autoFixResult}
                  onChange={(e) =>
                    setAutoFixResult(
                      e.target.value
                    )
                  }
                />

             <button
  type="button"
  className="small-button"
  onClick={() => {
    setExecuteCodeInput(autoFixResult);
    setActivePage("Execute Code");
  }}
>
  Use in Execute Code
</button>

              </div>

            )}

          </section>
        )}

        {/* =========================
            AGENT
        ========================= */}

        {activePage === "Agent" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Autonomous Agent
                </h3>

                <p>
                  Give the AI agent a software
                  development task
                </p>

              </div>

            </div>

            <div className="testing-section">

              <label className="testing-label">
                Project ID
              </label>

              <input
                className="ai-input"
                type="number"
                value={projectId}
                onChange={(e) =>
                  setProjectId(
                    Number(e.target.value)
                  )
                }
              />

            </div>

            <div className="testing-section">

              <label className="testing-label">
                Agent Task
              </label>

              <textarea
                className="ai-input"
                placeholder={`Example:
Analyze my Python project and create a function for calculating Fibonacci numbers.`}
                value={agentPrompt}
                onChange={(e) =>
                  setAgentPrompt(
                    e.target.value
                  )
                }
              />

            </div>

            <button
              className="primary-button"
              onClick={runAgent}
              disabled={
                agentLoading ||
                !agentPrompt.trim()
              }
            >
              {agentLoading
                ? "Agent Working..."
                : "Run Agent"}
            </button>

            {agentResult && (

              <div className="ai-response testing-result">

                <h3>
                  Agent Result
                </h3>

                <pre>
                  {agentResult}
                </pre>

              </div>

            )}

          </section>
        )}

        {/* =========================
            TESTING
        ========================= */}

        {activePage === "Testing" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Automated Testing
                </h3>

                <p>
                  Generate and execute tests
                  using AI
                </p>

              </div>

            </div>

            <div className="testing-section">

              <label className="testing-label">
                Python Code
              </label>

              <textarea
                className="ai-input testing-code-input"
                placeholder={`Example:
def add(a, b):
    return a + b`}
                value={testCode}
                onChange={(e) =>
                  setTestCode(
                    e.target.value
                  )
                }
              />

              <button
                className="primary-button"
                onClick={generateTests}
                disabled={
                  testLoading ||
                  !testCode.trim()
                }
              >
                {testLoading
                  ? "Generating..."
                  : "Generate Tests"}
              </button>

            </div>

            {generatedTests && (

              <div className="testing-section">

                <label className="testing-label">
                  Generated Tests
                </label>

                <textarea
                  className="ai-input testing-code-input"
                  value={generatedTests}
                  onChange={(e) =>
                    setGeneratedTests(
                      e.target.value
                    )
                  }
                />

                <button
                  className="primary-button"
                  onClick={runTests}
                  disabled={
                    testLoading ||
                    !generatedTests.trim()
                  }
                >
                  {testLoading
                    ? "Running..."
                    : "Run Tests"}
                </button>

              </div>

            )}

            {testResult && (

              <div className="ai-response testing-result">

                <h3>
                  Test Result
                </h3>

                <pre>
                  {testResult}
                </pre>

              </div>

            )}

          </section>
        )}

        {/* =========================
            ACTIVITY
        ========================= */}

        {activePage === "Activity" && (
          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h3>
                 Recent Activity
                </h3>

                <p>
                  Recent developer assistant
                  activity
                </p>

              </div>

            </div>

            <div className="activity-item">

              <span>✓</span>

              <div>

                <strong>
                  Backend connected
                </strong>

                <p>
                  FastAPI backend is responding.
                </p>

              </div>

            </div>

            <div className="activity-item">

              <span>▣</span>

              <div>

                <strong>
                  Projects loaded
                </strong>

                <p>
                  {projects.length} project(s)
                  available.
                </p>

              </div>

            </div>

            <div className="activity-item">

              <span>☷</span>

              <div>

                <strong>
                  Tasks loaded
                </strong>

                <p>
                  {tasks.length} task(s)
                  available.
                </p>

              </div>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default App;
