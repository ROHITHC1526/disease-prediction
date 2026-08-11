from fastapi import APIRouter, Depends, HTTPException
from typing import Dict, Any
from api.deps import get_current_user
from services.ml_service import predict_heart, predict_diabetes, predict_cancer
from db.database import get_database
from db.models import PredictionRecord
from datetime import datetime

router = APIRouter()

async def save_prediction(user_id: str, disease: str, features: dict, result: dict):
    db = get_database()
    record = {
        "user_id": user_id,
        "disease": disease,
        "input_features": features,
        "prediction": result["prediction"],
        "prediction_class": result["prediction_class"],
        "probability": result["probability"],
        "negative_probability": result["negative_probability"],
        "probability_percent": result["probability_percent"],
        "negative_probability_percent": result["negative_probability_percent"],
        "confidence": result["confidence"],
        "confidence_percent": result["confidence_percent"],
        "risk_level": result["risk_level"],
        "risk_score": result["risk_score"],
        "prediction_time": datetime.utcnow(),
        "shap": result["shap"]
    }
    # Update dictionary to include result so frontend can directly read the record
    result.update(record)
    
    await db.predictions.insert_one(record.copy())
    
    # Increment user prediction count
    await db.users.update_one({"_id": user_id}, {"$inc": {"prediction_count": 1}})
    
    return record

@router.post("/heart")
async def predict_heart_api(features: Dict[str, float], current_user: dict = Depends(get_current_user)):
    try:
        result = predict_heart(features)
        record = await save_prediction(current_user["_id"], "Heart Disease", features, result)
        record["id"] = str(record.pop("_id", ""))
        record["user_id"] = str(record["user_id"])
        return record
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/diabetes")
async def predict_diabetes_api(features: Dict[str, Any], current_user: dict = Depends(get_current_user)):
    try:
        result = predict_diabetes(features)
        record = await save_prediction(current_user["_id"], "Diabetes", features, result)
        record["id"] = str(record.pop("_id", ""))
        record["user_id"] = str(record["user_id"])
        return record
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/cancer")
async def predict_cancer_api(features: Dict[str, float], current_user: dict = Depends(get_current_user)):
    try:
        result = predict_cancer(features)
        record = await save_prediction(current_user["_id"], "Breast Cancer", features, result)
        record["id"] = str(record.pop("_id", ""))
        record["user_id"] = str(record["user_id"])
        return record
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
