from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv
import os

# Load env vars *before* importing chains, as chains.py initializes the LLM using env vars immediately
from pathlib import Path
env_path = Path('.') / '.env'
load_dotenv(dotenv_path=env_path)

from chains import generate_topics_chain, generate_scripts_chain, generate_clip_prompts_chain
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all. change for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TopicRequest(BaseModel):
    pass

class TopicResponse(BaseModel):
    topics: List[str]

class ScriptRequest(BaseModel):
    topic: str

class ScriptResponse(BaseModel):
    scripts: List[str]

class ClipRequest(BaseModel):
    script: str

class Clip(BaseModel):
    clip_number: int
    video_prompt: str
    audio_script: str

class ClipResponse(BaseModel):
    clips: List[Clip]


@app.post("/generate-topics", response_model=TopicResponse)
async def generate_topics(request: TopicRequest):
    try:
        topics = generate_topics_chain.invoke({})
        return TopicResponse(topics=topics)
    except Exception as e:
        print(f"Error generating topics: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-scripts", response_model=ScriptResponse)
async def generate_scripts(request: ScriptRequest):
    try:
        scripts = generate_scripts_chain.invoke({"topic": request.topic})
        return ScriptResponse(scripts=scripts)
    except Exception as e:
        print(f"Error generating scripts: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-clip-prompts", response_model=ClipResponse)
async def generate_clip_prompts(request: ClipRequest):
    try:
        clips_data = generate_clip_prompts_chain.invoke({"script": request.script})
        # Adapt output to Clip mode if necessary, but chain should return object or dict
        # parse the output if it's not already in the right format
        
        # Assuming chain returns a list of dicts that match Clip model
        formatted_clips = [Clip(**clip) for clip in clips_data]
        return ClipResponse(clips=formatted_clips)

    except Exception as e:
        print(f"Error generating clip prompts: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
