from supabase_client import supabase


def create_project(name: str, description: str = ""):
    response = supabase.table("projects").insert({
        "name": name,
        "description": description
    }).execute()

    return response.data


def create_task(
    project_id: int,
    task: str,
    generated_code: str = "",
    generated_tests: str = "",
    test_result: str = "",
    error: str = "",
    fixed_code: str = "",
    attempts: int = 0
):
    response = supabase.table("tasks").insert({
        "project_id": project_id,
        "task": task,
        "generated_code": generated_code,
        "generated_tests": generated_tests,
        "test_result": test_result,
        "error": error,
        "fixed_code": fixed_code,
        "attempts": attempts
    }).execute()

    return response.data
def get_projects():
    response = supabase.table("projects").select("*").order(
        "created_at",
        desc=True
    ).execute()

    return response.data
def get_tasks(project_id: int):
    response = supabase.table("tasks").select("*").eq(
        "project_id",
        project_id
    ).order(
        "created_at",
        desc=True
    ).execute()

    return response.data