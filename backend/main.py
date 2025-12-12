from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
import base64
import numpy as np
import face_recognition
import io
import jwt
import datetime
# from . import models, schemas, crud, database
import models
import schemas
import crud
import database

SECRET_KEY = "your_secret_key_here"  # Change this to a strong secret in production
ALGORITHM = "HS256"

app = FastAPI()

models.Base.metadata.create_all(bind=database.engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/register")
def register(user: schemas.UserRegister, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_username(db, user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    img_data = base64.b64decode(user.image)
    img = face_recognition.load_image_file(io.BytesIO(img_data))
    encodings = face_recognition.face_encodings(img)
    if not encodings:
        raise HTTPException(status_code=400, detail="No face detected")
    face_encoding = encodings[0].tobytes()
    crud.create_user(db, user.username, face_encoding)
    return {"message": "User registered successfully"}

@app.post("/login")
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_username(db, user.username)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found. Please register first.")
    img_data = base64.b64decode(user.image)
    img = face_recognition.load_image_file(io.BytesIO(img_data))
    encodings = face_recognition.face_encodings(img)
    if not encodings:
        raise HTTPException(status_code=400, detail="No face detected")
    face_encoding = encodings[0]
    db_face_encoding = np.frombuffer(db_user.face_encoding, dtype=np.float64)
    # Lower tolerance for stricter match
    tolerance = 0.4
    match = face_recognition.compare_faces([db_face_encoding], face_encoding, tolerance=tolerance)[0]
    distance = face_recognition.face_distance([db_face_encoding], face_encoding)[0]
    if not match or distance > tolerance:
        raise HTTPException(status_code=401, detail="Face does not match. Access denied.")
    # Issue JWT token
    payload = {
        "sub": user.username,
        "exp": datetime.datetime.now() + datetime.timedelta(hours=2)
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return {"message": "Login successful", "token": token} 