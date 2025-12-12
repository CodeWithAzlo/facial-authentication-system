from sqlalchemy.orm import Session
import models

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def create_user(db: Session, username: str, face_encoding: bytes):
    db_user = models.User(username=username, face_encoding=face_encoding)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user 