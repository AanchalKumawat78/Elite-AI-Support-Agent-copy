from langchain_groq import ChatGroq
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import json

from .rag_engine import get_rag_engine
from .utils import load_kb_metadata

app = FastAPI(title="AI Support Agent API")
rag_engine = get_rag_engine()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Source(BaseModel):
    title: str
    category: str
    tags: str

class QueryRequest(BaseModel):
    query: str

class QueryResponse(BaseModel):
    answer: str
    sources: List[Source]
    steps: Optional[List[str]] = None

@app.get("/knowledge")
async def get_knowledge():
    return load_kb_metadata()

@app.post("/analyze")
async def analyze_topic(request: QueryRequest):
    prompt = f"As a Senior Hosting Engineer, create a detailed step-by-step technical implementation plan for this topic: {request.query}"
    try:
        response = rag_engine.llm.invoke(prompt)
        return {"answer": response.content}
    except Exception as e:
        return {"answer": f"Analysis failed: {str(e)}"}

@app.post("/generate")
async def generate_article(request: QueryRequest):
    # Use a separate high-temperature instance for creative variety
    creative_llm = ChatGroq(model_name="llama-3.3-70b-versatile", temperature=0.9)
    prompt = f"STRICT JSON ONLY. Act as a Technical Architect. Write a COMPLETELY NEW, RANDOM, and ADVANCED support article for: {request.query}. DO NOT repeat basic topics. Pick a niche technical scenario. Format: {{\"title\": \"...\", \"content\": \"...\", \"tags\": \"...\"}}. No preamble."
    try:
        response = creative_llm.invoke(prompt)
        text = response.content
        start = text.find('{')
        end = text.rfind('}') + 1
        if start != -1 and end != 0:
            return {"answer": text[start:end]}
        return {"answer": text} 
    except Exception as e:
        return {"answer": f"Generation failed: {str(e)}"}

@app.post("/chat", response_model=QueryResponse)
async def chat(request: QueryRequest):
    try:
        result = rag_engine.query(request.query)
        return {
            "answer": result["answer"],
            "sources": result["sources"]
        }
    except Exception as e:
        return {
            "answer": f"Backend Error: {str(e)}",
            "sources": []
        }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
