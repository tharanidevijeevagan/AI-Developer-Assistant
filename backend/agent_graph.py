
from langgraph.graph import StateGraph, START, END

from agent import AgentState
from code_generator import generate_code
from test_generator import generate_tests
from test_runner import run_tests
from error_fixer import fix_code


def generate_code_node(state: AgentState):
    print("AGENT STEP 1: Generating code")

    code = generate_code(state["task"])

    print("AGENT STEP 1 COMPLETE")

    return {
        "code": code,
        "attempts": 0
    }


def generate_tests_node(state: AgentState):
    print("AGENT STEP 2: Generating tests")

    tests = generate_tests(state["code"])

    print("AGENT STEP 2 COMPLETE")

    return {
        "tests": tests
    }


def run_tests_node(state: AgentState):
    print("AGENT STEP 3: Running tests")

    result = run_tests(
        state["code"],
        state["tests"]
    )

    print("AGENT STEP 3 COMPLETE")
    print("TEST STATUS:", result.get("status"))
    print("TEST ERROR:", result.get("error"))

    return {
        "result": result["status"],
        "error": result["error"]
    }


def fix_error_node(state: AgentState):
    print("AGENT STEP 4: Fixing code")

    fixed_code = fix_code(
        state["code"],
        state["error"]
    )

    print("AGENT STEP 4 COMPLETE")

    return {
        "code": fixed_code,
        "attempts": state["attempts"] + 1
    }


def check_result(state: AgentState):
    if state["result"] == "passed":
        print("AGENT WORKFLOW SUCCESS")
        return "success"

    if state["attempts"] >= 3:
        print("AGENT WORKFLOW FAILED: Maximum attempts reached")
        return "failed"

    return "fix"


graph = StateGraph(AgentState)

graph.add_node("generate_code", generate_code_node)
graph.add_node("generate_tests", generate_tests_node)
graph.add_node("run_tests", run_tests_node)
graph.add_node("fix_error", fix_error_node)

graph.add_edge(START, "generate_code")
graph.add_edge("generate_code", "generate_tests")
graph.add_edge("generate_tests", "run_tests")

graph.add_conditional_edges(
    "run_tests",
    check_result,
    {
        "success": END,
        "fix": "fix_error",
        "failed": END
    }
)

graph.add_edge("fix_error", "run_tests")

app = graph.compile()
