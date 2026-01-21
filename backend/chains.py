import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List

# Setup LLM
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", google_api_key=os.getenv("GEMINI_API_KEY"))

# --- Topic Generation ---
class TopicList(BaseModel):
    topics: List[str] = Field(description="A list of 4-5 unique horror video topics")

topic_parser = JsonOutputParser(pydantic_object=TopicList)

topic_prompt = PromptTemplate(
    template="""You are a creative horror content strategist for short-form video reels.
    Generate 4-5 unique, high-engagement horror video topics suitable for 30-60 second reels.
    The topics should be psychological, paranormal, or mystery-based.
    Output purely the list of topics as strings.
    
    Format instructions:
    {format_instructions}
    """,
    input_variables=[],
    partial_variables={"format_instructions": topic_parser.get_format_instructions()},
)

generate_topics_chain = topic_prompt | llm | topic_parser | (lambda x: x["topics"])


# --- Script Generation ---
class ScriptList(BaseModel):
    scripts: List[str] = Field(description="A list of 3-4 short horror scripts")

script_parser = JsonOutputParser(pydantic_object=ScriptList)

script_prompt = PromptTemplate(
    template="""You are an expert horror scriptwriter for short reels.
    Based on the topic: "{topic}", generate 3-4 different scripts.
    Each script must:
    - Be short (suitable for a 250-300s reel).
    - Have a clear beginning -> tension -> hook ending.
    - Be designed to be split into multiple 5-second clips consistently.
    
    Format instructions:
    {format_instructions}
    """,
    input_variables=["topic"],
    partial_variables={"format_instructions": script_parser.get_format_instructions()},
)

generate_scripts_chain = script_prompt | llm | script_parser | (lambda x: x["scripts"])


# --- Clip Prompt Generation ---
class ClipPrompt(BaseModel):
    clip_number: int = Field(description="The sequence number of the clip")
    video_prompt: str = Field(description="Visual description: lighting, environment, camera movement, horror elements. No transitions.")
    audio_script: str = Field(description="Narration or dialogue text only.")

class ClipList(BaseModel):
    clips: List[ClipPrompt] = Field(description="List of exactly all clips for the script")

clip_parser = JsonOutputParser(pydantic_object=ClipList)

clip_prompt_template = PromptTemplate(
    template="""You are a technical director for AI video generation.
    Take the following short horror script and break it down into a series of 5-second clips.
    
    Script:
    "{script}"
    
    For each clip, provide:
    1. Video Prompt: A detailed visual description optimized for an AI video generator. Focus on atmosphere, lighting (e.g., chiaroscuro, flickering), environment, and camera cues (e.g., slow zoom, handheld).
    2. Audio Script: The exact narration or dialogue for that 5-second segment.
    
    Rules:
    - Each clip must represent roughly 5 seconds of time.
    - Do NOT include transition instructions (like "fade to black") between clips.
    - Make the video prompts strictly visual.
    
    Format instructions:
    {format_instructions}
    """,
    input_variables=["script"],
    partial_variables={"format_instructions": clip_parser.get_format_instructions()},
)

generate_clip_prompts_chain = clip_prompt_template | llm | clip_parser | (lambda x: x["clips"])
