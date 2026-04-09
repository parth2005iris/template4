from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Portfolio API", version="1.0.0")

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


class ContactResponse(BaseModel):
    success: bool
    message: str


@app.get("/")
def root():
    return {"status": "ok", "service": "Portfolio API"}


@app.post("/contact", response_model=ContactResponse)
async def contact(payload: ContactRequest):
    if len(payload.name.strip()) < 2:
        raise HTTPException(status_code=422, detail="Name must be at least 2 characters.")
    if len(payload.message.strip()) < 10:
        raise HTTPException(status_code=422, detail="Message must be at least 10 characters.")

    # In production, send an email here via SMTP / SendGrid / Resend etc.
    # For now we log to stdout and return success.
    print(f"[Contact] From: {payload.name} <{payload.email}>")
    print(f"[Contact] Subject: {payload.subject}")
    print(f"[Contact] Message: {payload.message}")

    return ContactResponse(
        success=True,
        message="Thanks for reaching out! I'll get back to you within 24 hours.",
    )
