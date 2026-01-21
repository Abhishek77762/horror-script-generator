import os
import traceback
from dotenv import load_dotenv
from pathlib import Path

# Force load .env
env_path = Path('.') / '.env'
loaded = load_dotenv(dotenv_path=env_path)
print(f"Loaded .env: {loaded}")
print(f"API Key present: {bool(os.getenv('GEMINI_API_KEY'))}")

try:
    from chains import generate_topics_chain
    print("Invoking generate_topics_chain...")
    result = generate_topics_chain.invoke({})
    print("Result:", result)
except Exception:
    traceback.print_exc()
