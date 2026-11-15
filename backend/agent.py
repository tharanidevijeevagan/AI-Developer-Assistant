
from typing import TypedDict


class AgentState(TypedDict):
    project_id: int
    task: str
    code: str
    tests: str
    result: str
    error: str
    attempts: int
