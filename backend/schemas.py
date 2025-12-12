from pydantic import BaseModel

class UserRegister(BaseModel):
    username: str
    image: str  # base64 encoded image...

class UserLogin(BaseModel):
    username: str
    image: str  # base64 encoded image 