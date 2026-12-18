
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Dizzy Voice Assistant")

# Allow communication with our frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Structure of incoming messages
class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "assistant": "Dizzy",
        "status": "Backend is running!"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    user_message = request.message

    return {
        "reply": f"I received your message: {user_message}"
    }
