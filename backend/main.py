from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import catalog
from agent import run_agent_turn

app = FastAPI(title="Juno API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    session_id: str
    message: str


@app.get("/products")
def list_products():
    return catalog.all_products()


@app.post("/chat")
def chat(req: ChatRequest):
    return run_agent_turn(req.session_id, req.message)
