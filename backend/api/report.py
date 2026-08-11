from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from api.deps import get_current_user
from db.database import get_database
from services.pdf_service import generate_pdf_report
# pyrefly: ignore [missing-import]
from bson import ObjectId
import os

router = APIRouter()

@router.post("/pdf/{record_id}")
async def get_pdf_report(record_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    try:
        obj_id = ObjectId(record_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid record ID")
        
    record = await db.predictions.find_one({"_id": obj_id, "user_id": current_user["_id"]})
    if not record:
        raise HTTPException(status_code=404, detail="Prediction record not found")
        
    # generate PDF
    pdf_path = generate_pdf_report(record, current_user)
    
    if os.path.exists(pdf_path):
        return FileResponse(pdf_path, media_type="application/pdf", filename=f"report_{record_id}.pdf")
    else:
        raise HTTPException(status_code=500, detail="Error generating PDF")
