# 🧑‍💻 Face Authentication Login System

A production-grade **Face Recognition Authentication System** built using **FastAPI**, **React.js**, and **dlib (face_recognition)**.  
Users can register and log in using their face — **no password required**.

<p align="center">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white" />
  <img src="https://img.shields.io/badge/dlib-Face%20Recognition-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" />
</p>

---

## 🚀 Overview

This system enables **secure, real-time face authentication without passwords**.  
It uses **dlib’s 128-D facial embeddings** to compare and authenticate users.

---

## 🔐 Key Features
- Face-based registration  
- Passwordless face login  
- 128-D embedding extraction using dlib  
- JWT authentication  
- FastAPI backend  
- React.js frontend with camera capture  
- SQLAlchemy ORM (SQLite / PostgreSQL)  
- High accuracy face matching (**distance < 0.4**)  

---

## 🧩 Tech Stack

### **Backend — FastAPI (Python)**
- FastAPI (REST API)
- SQLAlchemy ORM
- JWT (python-jose)
- face_recognition (dlib-based)
- OpenCV
- NumPy
- SQLite / PostgreSQL

### **Frontend — React.js**
- React + Hooks
- WebRTC Camera Capture
- Axios API Integration  

---

## 📦 Project Structure
```

project/
│
├── backend/
│ ├── main.py
│ ├── models.py
│ ├── schemas.py
│ ├── crud.py
│ ├── database.py
│ ├── requirements.txt
│ └── ...
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── package.json
│ └── ...
│
└── README.md

---
```


---

## ⚙️ Backend Setup (FastAPI)

### 1️⃣ Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate      # Linux / Mac
venv\Scripts\activate         # Windows

2️⃣ Install Dependencies
pip install -r requirements.txt

requirements.txt
fastapi
uvicorn
sqlalchemy
python-jose
face_recognition
dlib
numpy
opencv-python
pydantic

3️⃣ Start Backend Server
uvicorn main:app --reload

Backend runs at:
➡ http://localhost:8000


🌐 Frontend Setup (React.js)
1️⃣ Install packages
npm install


2️⃣ Run React App
npm start


Frontend runs at:
➡ http://localhost:3000

🔌 API Endpoints
📝 Register User — POST /register

Request
{
  "username": "username",
  "image": "BASE64_IMAGE_STRING"
}


Response
{
  "message": "User registered successfully"
}


🔐 Login via Face Match — POST /login

Request
{
  "username": "username",
  "image": "BASE64_IMAGE_STRING"
}

Response
{
  "message": "Login successful",
  "token": "JWT_TOKEN"
}

👁️ How Face Recognition Works

React captures a live face image

Converts it into Base64

Backend decodes the image

face_recognition extracts 128-D embedding

During login:

Stored embedding is loaded

Euclidean distance compared

distance < 0.4 = match

JWT token returned

🛠️ Internal Components
| Purpose                   | Technology              |
| ------------------------- | ----------------------- |
| Face Detection & Encoding | dlib / face_recognition |
| API Server                | FastAPI                 |
| Frontend UI               | React.js                |
| Auth System               | JWT                     |
| ORM                       | SQLAlchemy              |
| Database                  | SQLite / PostgreSQL     |
| Numerical Ops             | NumPy                   |
| Camera API                | WebRTC                  |


✍️ Author

Azlan Shah
📧 Email: codewithazlo@gmail.com

---