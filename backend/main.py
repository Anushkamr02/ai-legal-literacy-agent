from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from rag_pipeline import generate_answer

app = FastAPI()

# Enable CORS so React frontend can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body format
class ChatRequest(BaseModel):
    question: str


# Root endpoint (to test if API is running)
@app.get("/")
def read_root():
    return {"message": "AI Legal Assistant API is running"}


# Chat endpoint
@app.post("/chat")
def chat(request: ChatRequest):
    try:
        answer = generate_answer(request.question)

        return {
            "answer": answer
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Something went wrong while generating the answer."
        )