from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class ParkingSlotBase(BaseModel):
    slot_number: str
    vehicle_type: str
    price_per_hour: float
    is_available: bool

class ParkingSlot(ParkingSlotBase):
    id: int
    lot_id: int

    class Config:
        from_attributes = True

class ParkingLotBase(BaseModel):
    name: str
    location: str

class ParkingLotCreate(ParkingLotBase):
    pass

class ParkingLot(ParkingLotBase):
    id: int
    owner_id: int
    slots: List[ParkingSlot] = []

    class Config:
        from_attributes = True

class BookingBase(BaseModel):
    slot_id: int
    vehicle_number: str
    end_time: datetime

class BookingCreate(BookingBase):
    pass

class Booking(BookingBase):
    id: int
    ticket_id: str
    user_id: int
    start_time: datetime
    total_price: float
    status: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
