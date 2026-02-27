from .database import SessionLocal, engine
from . import models, auth

def seed_data():
    # Create tables if they don't exist
    models.Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # 1. Create a dummy owner
    owner = db.query(models.User).filter(models.User.email == "owner@smartpark.ai").first()
    if not owner:
        owner = models.User(
            email="owner@smartpark.ai",
            full_name="Varshini Lot Owner",
            hashed_password=auth.get_password_hash("owner123"),
            role="owner"
        )
        db.add(owner)
        db.commit()
        db.refresh(owner)

    # 2. Create a dummy user
    user = db.query(models.User).filter(models.User.email == "user@gmail.com").first()
    if not user:
        user = models.User(
            email="user@gmail.com",
            full_name="Test User",
            hashed_password=auth.get_password_hash("user123"),
            role="user"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    # 3. Create a Parking Lot
    lot = db.query(models.ParkingLot).filter(models.ParkingLot.name == "Grand Central Block A").first()
    if not lot:
        lot = models.ParkingLot(
            name="Grand Central Block A",
            location="Bangalore, IND",
            owner_id=owner.id
        )
        db.add(lot)
        db.commit()
        db.refresh(lot)

        # 4. Create Slots
        for i in range(1, 11):
            slot = models.ParkingSlot(
                slot_number=f"A-{i}",
                vehicle_type="car" if i < 8 else "bike",
                price_per_hour=50.0 if i < 8 else 20.0,
                is_available=True,
                lot_id=lot.id
            )
            db.add(slot)
        db.commit()

    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_data()
