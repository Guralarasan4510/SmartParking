from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import uvicorn
import uuid

from . import models, schemas, auth, database
from .database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="SmartPark AI API")

# CORS setup for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to SmartPark AI API - The Future of Parking"}

@app.get("/api/health")
async def health():
    return {"status": "healthy"}

# Auth Endpoints
@app.post("/auth/register", response_model=schemas.User)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(
        email=user.email,
        full_name=user.full_name,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/auth/login")
def login(user_credentials: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == user_credentials.email).first()
    if not user or not auth.verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = auth.create_access_token(data={"sub": user.email})
    return {
        "access_token": access_token, 
        "token_type": "bearer",
        "user": {
            "email": user.email,
            "full_name": user.full_name,
            "role": user.role
        }
    }

# Parking Lots & Slots
@app.get("/parking/lots", response_model=List[schemas.ParkingLot])
def get_lots(db: Session = Depends(get_db)):
    return db.query(models.ParkingLot).all()

@app.get("/parking/lot/{lot_id}/slots", response_model=List[schemas.ParkingSlot])
def get_slots(lot_id: int, db: Session = Depends(get_db)):
    return db.query(models.ParkingSlot).filter(models.ParkingSlot.lot_id == lot_id).all()

# Bookings
@app.post("/bookings/create", response_model=schemas.Booking)
def create_booking(
    booking: schemas.BookingCreate, 
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    slot = db.query(models.ParkingSlot).filter(models.ParkingSlot.id == booking.slot_id).first()
    if not slot or not slot.is_available:
        raise HTTPException(status_code=400, detail="Slot not available")
    
    ticket_id = f"SP-{uuid.uuid4().hex[:8].upper()}"
    new_booking = models.Booking(
        ticket_id=ticket_id,
        user_id=current_user.id,
        slot_id=booking.slot_id,
        vehicle_number=booking.vehicle_number,
        end_time=booking.end_time,
        total_price=slot.price_per_hour, # Simplification
        status="active"
    )
    
    # Mark slot as unavailable
    slot.is_available = False
    
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    return new_booking

# ML Verification Mock
@app.post("/ml/verify-plate")
async def verify_plate(plate_image_data: str):
    # This would call the ML module
    return {
        "plate": "KA01MJ5021",
        "confidence": 0.98,
        "vehicle_type": "Car"
    }

if __name__ == "__main__":
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
