from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact Form Models
class ContactFormCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=15)
    grade: str
    area_of_interest: str
    message: Optional[str] = None

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    grade: str
    area_of_interest: str
    message: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

# Blog Models
class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    title: str
    slug: str
    excerpt: str
    content: str
    author: str
    category: str
    image_url: str
    created_at: str
    read_time: str

# Faculty Models
class Faculty(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    designation: str
    specialization: str
    experience: str
    image_url: str
    education: str


# Routes
@api_router.get("/")
async def root():
    return {"message": "Guru Vyas Academy API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Contact Form Routes
@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input: ContactFormCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactForm(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.contacts.insert_one(doc)
    return contact_obj

@api_router.get("/contacts", response_model=List[ContactForm])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    
    for contact in contacts:
        if isinstance(contact['created_at'], str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    
    return contacts

# Blog Routes (Static data for now)
@api_router.get("/blogs", response_model=List[BlogPost])
async def get_blogs():
    blogs = [
        {
            "id": "1",
            "title": "How to Ace Your 10th Board Exams",
            "slug": "ace-10th-board-exams",
            "excerpt": "Discover proven strategies and study techniques to excel in your CBSE/ICSE 10th board examinations.",
            "content": "Complete guide to board exam preparation...",
            "author": "Dr. Vyas",
            "category": "Study Tips",
            "image_url": "https://images.pexels.com/photos/18012463/pexels-photo-18012463.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "created_at": "2024-01-15",
            "read_time": "5 min read"
        },
        {
            "id": "2",
            "title": "Choosing Between Science and Commerce After 10th",
            "slug": "science-vs-commerce",
            "excerpt": "A comprehensive guide to help students make the right stream choice based on their interests and career goals.",
            "content": "Making the right choice for your future...",
            "author": "Prof. Sharma",
            "category": "Career Guidance",
            "image_url": "https://images.pexels.com/photos/18012459/pexels-photo-18012459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "created_at": "2024-01-20",
            "read_time": "7 min read"
        },
        {
            "id": "3",
            "title": "Effective Study Tips for Vashi Students",
            "slug": "study-tips-vashi-students",
            "excerpt": "Local insights and study strategies tailored for students in Navi Mumbai preparing for competitive exams.",
            "content": "Study tips for local students...",
            "author": "Dr. Vyas",
            "category": "Study Tips",
            "image_url": "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHw0fHx0ZWFjaGVyJTIwbWVudG9yaW5nJTIwc3R1ZGVudCUyMGNsYXNzcm9vbXxlbnwwfHx8fDE3NzQ5NDY0ODh8MA&ixlib=rb-4.1.0&q=85",
            "created_at": "2024-02-01",
            "read_time": "4 min read"
        }
    ]
    return blogs

# Faculty Routes (Static data)
@api_router.get("/faculty", response_model=List[Faculty])
async def get_faculty():
    faculty = [
        {
            "id": "1",
            "name": "Dr. Ramesh Vyas",
            "designation": "Founder & Mathematics Expert",
            "specialization": "Mathematics (Class VII-XII)",
            "experience": "20+ Years",
            "image_url": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
            "education": "Ph.D. Mathematics, Mumbai University"
        },
        {
            "id": "2",
            "name": "Prof. Sunita Sharma",
            "designation": "Science Department Head",
            "specialization": "Physics & Chemistry",
            "experience": "15+ Years",
            "image_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
            "education": "M.Sc. Physics, IIT Bombay"
        },
        {
            "id": "3",
            "name": "Mr. Anil Kulkarni",
            "designation": "Commerce Faculty",
            "specialization": "Accounts & Economics",
            "experience": "12+ Years",
            "image_url": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
            "education": "M.Com, CA Inter"
        },
        {
            "id": "4",
            "name": "Ms. Priya Desai",
            "designation": "Biology Expert",
            "specialization": "Biology (XI-XII & NEET)",
            "experience": "10+ Years",
            "image_url": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
            "education": "M.Sc. Biotechnology"
        },
        {
            "id": "5",
            "name": "Mr. Vikram Joshi",
            "designation": "English & Communication",
            "specialization": "English Literature & Grammar",
            "experience": "8+ Years",
            "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
            "education": "M.A. English, Cambridge CELTA"
        },
        {
            "id": "6",
            "name": "Dr. Meera Patil",
            "designation": "NIOS Coordinator",
            "specialization": "Open Schooling & Flexible Education",
            "experience": "14+ Years",
            "image_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
            "education": "Ph.D. Education"
        }
    ]
    return faculty


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
