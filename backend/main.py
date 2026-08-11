import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from db.database import connect_to_mongo, close_mongo_connection
from services.ml_service import load_models
from api.auth import router as auth_router
from api.predict import router as predict_router
from api.history import router as history_router
from api.report import router as report_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup actions
    await connect_to_mongo()
    load_models()
    yield
    # Shutdown actions
    await close_mongo_connection()

app = FastAPI(title="Disease Prediction API", lifespan=lifespan)

# Setup CORS
origins = [
    "http://localhost:5173",  # React Vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(auth_router, prefix="/api/user", tags=["User Profile"]) # /profile is in auth_router
app.include_router(predict_router, prefix="/api/predict", tags=["Prediction"])
app.include_router(history_router, prefix="/api", tags=["History & Dashboard"])
app.include_router(report_router, prefix="/api/report", tags=["Report"])

@app.get("/")
async def root():
    return {"message": "Welcome to the Disease Prediction API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=False)
