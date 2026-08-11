from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, List, Any
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserInDB(UserBase):
    id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    avatar: Optional[str] = None
    prediction_count: int = 0

class PredictionRecord(BaseModel):
    user_id: str
    disease: str
    input_features: Dict[str, Any]
    prediction: str
    probability: float
    confidence_score: float
    risk_level: str
    prediction_time: datetime = Field(default_factory=datetime.utcnow)
    shap_explanation: Optional[Dict[str, Any]] = None

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
