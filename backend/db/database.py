# pyrefly: ignore [missing-import]
from motor.motor_asyncio import AsyncIOMotorClient
from core.config import settings

client = None
db = None

async def connect_to_mongo():
    global client, db
    print("Connecting to MongoDB...")
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    db = client.disease_prediction
    print("Connected to MongoDB!")

async def close_mongo_connection():
    global client
    if client:
        print("Closing MongoDB connection...")
        client.close()
        print("MongoDB connection closed.")

def get_database():
    return db
