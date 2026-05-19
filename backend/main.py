from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Personal Calculator API")

# Allow the React app (running on port 5173) to talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CalculateRequest(BaseModel):
    """What the frontend sends when you press ="""
    a: float
    b: float
    operation: str  # "+", "-", "*", "/"


class CalculateResponse(BaseModel):
    result: float


@app.get("/")
def root():
    return {"message": "Calculator API is running. Try POST /calculate"}


@app.post("/calculate", response_model=CalculateResponse)
def calculate(body: CalculateRequest):
    a, b, op = body.a, body.b, body.operation

    if op == "+":
        result = a + b
    elif op == "-":
        result = a - b
    elif op == "*":
        result = a * b
    elif op == "/":
        if b == 0:
            raise HTTPException(status_code=400, detail="Cannot divide by zero")
        result = a / b
    else:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown operation: {op}. Use +, -, *, or /",
        )

    return CalculateResponse(result=result)
