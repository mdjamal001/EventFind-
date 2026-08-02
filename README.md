# EventFind 🎪 — Event Discovery, Volunteer Marketplace & RAG AI Concierge

---

## 🌟 Key Features

* **Event Discovery & Semantic Filtering**  
  Filter upcoming and active events by category, price range, language, city choice, or search keywords. Real-time automatic date invalidation prevents registrations for expired events.

* **RAG-Powered AI Concierge (`EventBot`)**  
  Context-aware AI chatbot powered by Google Gemini and MongoDB context retrieval. Answers queries on event schedules, guidelines, ticket availability, and gives personalized answers based on logged-in user profiles.

* **QR-Based Check-in & Pass Verification**  
  Generates unique QR passes for confirmed attendees. Organizers can scan and verify attendee passes instantly on-site.

* **Volunteer Recruitment Workflow**  
  Hosts can enable volunteer recruitment with specified slot limits. Applicants can apply and track application statuses.

* **Razorpay Payment Gateway**  
  Integrated online ticketing checkout with automated signature verification for paid event registrations.

* **Organizer Host Dashboard & Event Lifecycle (CRUD)**  
  Full event management dashboard to host events, upload Cloudinary cover images, edit event details/ticket capacity, and delete events with automatic registration cleanup.

---
```

* **Frontend**: React 18, Vite, React Router v6, Tailwind CSS, Lucide Icons.
* **Backend**: Node.js, Express, MongoDB (Mongoose ORM), JWT Authentication.
* **AI & RAG**: Google Generative AI SDK (`@google/generative-ai`), MongoDB Context Retrieval.
* **Services**: Razorpay (Payments), Cloudinary (Image Hosting).

---

## 🚀 Quick Start Guide

### Prerequisites
* **Node.js** (v18+)
* **MongoDB** (Local instance or MongoDB Atlas Cluster)

---

### 1. Backend Setup

```bash
# Navigate to Backend directory
cd Backend

# Install dependencies
npm install

# Create .env file with your credentials
```

Create a `.env` file in `Backend/`:
```env
PORT = 5000
DATABASE_URL = mongodb://127.0.0.1:27017/eventfind
JWT_SECRET_KEY = your_jwt_secret_key

# Optional APIs
GEMINI_API_KEY = AIzaSy_your_google_ai_studio_key
CLOUDINARY_CLOUD_NAME = your_cloudinary_name
CLOUDINARY_API_KEY = your_cloudinary_key
CLOUDINARY_API_SECRET = your_cloudinary_secret
RAZOR_PAY_KEY = your_razorpay_key
RAZOR_PAY_SECRET = your_razorpay_secret
```

Seed initial sample events and test user accounts:
```bash
npm run seed
```

Start backend development server:
```bash
npm run dev
```

---

### 2. Frontend Setup

Open a new terminal:
```bash
# Navigate to Frontend directory
cd Frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 🔑 Demo User Credentials (Seeded)

| Role | Username | Password |
| :--- | :--- | :--- |
| **Organizer (Host)** | `alex_organizer` | `password123` |
| **Participant** | `sarah_participant` | `password123` |
| **Volunteer** | `john_volunteer` | `password123` |
