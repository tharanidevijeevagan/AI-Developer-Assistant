import os
import time
import random

from dotenv import load_dotenv
from google import genai


# ============================================
# LOAD ENVIRONMENT VARIABLES
# ============================================

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is not set")


# ============================================
# GEMINI CLIENT
# ============================================

client = genai.Client(api_key=api_key)


# ============================================
# MODELS
# ============================================

# Primary model first.
# If it is temporarily unavailable, the code
# will try the fallback models.

MODELS = [
    "gemini-3.6-flash",
    "gemini-3-flash-preview",
]


# ============================================
# RETRY SETTINGS
# ============================================

MAX_RETRIES_PER_MODEL = 3

INITIAL_DELAY = 2

MAX_DELAY = 15


# ============================================
# TEMPORARY ERROR CHECK
# ============================================

def is_temporary_error(error_message: str) -> bool:

    temporary_errors = [
        "429",
        "RESOURCE_EXHAUSTED",
        "500",
        "INTERNAL",
        "502",
        "503",
        "UNAVAILABLE",
        "504",
        "DEADLINE_EXCEEDED",
    ]

    return any(
        error in error_message
        for error in temporary_errors
    )


# ============================================
# ASK GEMINI
# ============================================

def ask_gemini(prompt: str):

    last_error = None

    # --------------------------------------------
    # Try each model
    # --------------------------------------------

    for model in MODELS:

        print()
        print("=" * 60)
        print(f"Trying Gemini model: {model}")
        print("=" * 60)

        # ----------------------------------------
        # Retry current model
        # ----------------------------------------

        for attempt in range(MAX_RETRIES_PER_MODEL):

            try:

                print(
                    f"Attempt "
                    f"{attempt + 1}/"
                    f"{MAX_RETRIES_PER_MODEL}"
                )

                response = client.models.generate_content(
                    model=model,
                    contents=prompt
                )

                # --------------------------------
                # Check response
                # --------------------------------

                if response is None:

                    raise Exception(
                        "Gemini returned an empty response."
                    )

                if not response.text:

                    raise Exception(
                        "Gemini returned an empty text response."
                    )

                print(
                    f"Success using model: {model}"
                )

                return response.text

            except Exception as e:

                last_error = e

                error_message = str(e)

                print()
                print(
                    f"Gemini error using {model}:"
                )
                print(error_message)

                # --------------------------------
                # Check whether retry is useful
                # --------------------------------

                if not is_temporary_error(
                    error_message
                ):

                    print(
                        "Non-temporary error."
                    )

                    # Don't keep retrying the
                    # same model for errors such
                    # as invalid API requests.

                    break

                # --------------------------------
                # Retry current model
                # --------------------------------

                if attempt < MAX_RETRIES_PER_MODEL - 1:

                    delay = min(
                        INITIAL_DELAY * (2 ** attempt)
                        + random.uniform(0, 1),
                        MAX_DELAY
                    )

                    print(
                        f"Temporary Gemini error."
                    )

                    print(
                        f"Retrying in "
                        f"{delay:.1f} seconds..."
                    )

                    time.sleep(delay)

                else:

                    print()
                    print(
                        f"Model {model} failed "
                        f"after "
                        f"{MAX_RETRIES_PER_MODEL} "
                        f"attempts."
                    )

        # ----------------------------------------
        # Try next fallback model
        # ----------------------------------------

        print()
        print(
            f"Moving to next fallback model..."
        )

    # ============================================
    # ALL MODELS FAILED
    # ============================================

    if last_error:

        raise last_error

    raise Exception(
        "Gemini API request failed."
    )