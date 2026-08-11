from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from db.models import UserCreate, UserInDB, Token
from core.security import get_password_hash, verify_password, create_access_token
from db.database import get_database
from api.deps import get_current_user
from datetime import datetime

router = APIRouter()

@router.post("/register", response_model=UserInDB)
async def register(user: UserCreate):
    db = get_database()
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    new_user = {
        "name": user.name,
        "email": user.email,
        "hashed_password": hashed_password,
        "created_at": datetime.utcnow(),
        "prediction_count": 0,
        "avatar": None
    }
    
    result = await db.users.insert_one(new_user)
    new_user["id"] = str(result.inserted_id)
    return UserInDB(**new_user)

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    db = get_database()
    user = await db.users.find_one({"email": form_data.username})
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": user["email"]})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/logout")
async def logout():
    return {"message": "Successfully logged out. Client should remove the token."}

@router.get("/profile", response_model=UserInDB)
async def get_profile(current_user: dict = Depends(get_current_user)):
    return UserInDB(**current_user)

@router.put("/profile", response_model=UserInDB)
async def update_profile(update_data: dict, current_user: dict = Depends(get_current_user)):
    db = get_database()
    # Allowing update of name and avatar
    update_fields = {}
    if "name" in update_data:
        update_fields["name"] = update_data["name"]
    if "avatar" in update_data:
        update_fields["avatar"] = update_data["avatar"]
        
    if update_fields:
        await db.users.update_one(
            {"_id": current_user["_id"]},
            {"$set": update_fields}
        )
        current_user.update(update_fields)
        
    return UserInDB(**current_user)

from pydantic import BaseModel

class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str

@router.put("/password")
async def change_password(request: PasswordChangeRequest, current_user: dict = Depends(get_current_user)):
    db = get_database()
    
    # Verify current password
    if not verify_password(request.current_password, current_user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Incorrect current password")
        
    # Hash new password
    new_hashed = get_password_hash(request.new_password)
    
    # Update in DB
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": {"hashed_password": new_hashed}}
    )
    
    return {"message": "Password updated successfully"}
