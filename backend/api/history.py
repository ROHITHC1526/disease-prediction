from fastapi import APIRouter, Depends, HTTPException
from typing import List, Dict, Any
from api.deps import get_current_user
from db.database import get_database
# pyrefly: ignore [missing-import]
from bson import ObjectId

router = APIRouter()

@router.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    db = get_database()
    cursor = db.predictions.find({"user_id": current_user["_id"]}).sort("prediction_time", -1)
    history = await cursor.to_list(length=100)
    for record in history:
        record["id"] = str(record.pop("_id"))
        record["user_id"] = str(record["user_id"])
    return history

@router.delete("/history/{record_id}")
async def delete_history(record_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    try:
        obj_id = ObjectId(record_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid record ID")
        
    result = await db.predictions.delete_one({"_id": obj_id, "user_id": current_user["_id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Record not found")
        
    # Decrement user prediction count
    await db.users.update_one({"_id": current_user["_id"]}, {"$inc": {"prediction_count": -1}})
    
    return {"message": "Record deleted successfully"}

@router.get("/dashboard")
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    db = get_database()
    pipeline = [
        {"$match": {"user_id": current_user["_id"]}},
        {"$group": {
            "_id": "$disease",
            "count": {"$sum": 1},
            "very_high_risk": {"$sum": {"$cond": [{"$eq": ["$risk_level", "Very High"]}, 1, 0]}},
            "high_risk": {"$sum": {"$cond": [{"$eq": ["$risk_level", "High"]}, 1, 0]}},
            "medium_risk": {"$sum": {"$cond": [{"$eq": ["$risk_level", "Medium"]}, 1, 0]}},
            "low_risk": {"$sum": {"$cond": [{"$eq": ["$risk_level", "Low"]}, 1, 0]}}
        }}
    ]
    cursor = db.predictions.aggregate(pipeline)
    stats = await cursor.to_list(length=10)
    
    total = sum(item["count"] for item in stats)
    
    # Format the stats
    formatted = {
        "total_predictions": total,
        "disease_breakdown": {item["_id"]: item["count"] for item in stats},
        "risk_breakdown": {
            "Very High": sum(item["very_high_risk"] for item in stats),
            "High": sum(item["high_risk"] for item in stats),
            "Medium": sum(item["medium_risk"] for item in stats),
            "Low": sum(item["low_risk"] for item in stats),
        }
    }
    
    return formatted
