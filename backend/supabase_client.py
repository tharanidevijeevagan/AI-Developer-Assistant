import os
from pathlib import Path
from dotenv import load_dotenv
from supabase import create_client, Client

# Find .env in the project root
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

supabase_url = os.getenv("SUPABASE_URL")
supabase_secret_key = os.getenv("SUPABASE_SECRET_KEY")

if not supabase_url:
    raise ValueError("SUPABASE_URL is not set")

if not supabase_secret_key:
    raise ValueError("SUPABASE_SECRET_KEY is not set")

supabase: Client = create_client(
    supabase_url,
    supabase_secret_key
)