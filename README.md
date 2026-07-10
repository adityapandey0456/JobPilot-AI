# 🚀 JobPilot AI - AI Powered Career Automation Platform

An intelligent full-stack AI platform that automates the job application process using LLMs.  
JobPilot AI analyzes resumes, matches suitable jobs, generates personalized applications, tracks recruiter responses, and provides AI-powered career guidance.

---

## 🌟 Overview

JobPilot AI is an end-to-end career automation system designed to help candidates optimize their job search journey.

The platform combines:

- 🤖 Large Language Models (LLMs)
- 📄 Resume Intelligence
- 🎯 AI Job Matching
- 📧 Gmail Automation
- 📊 Career Analytics
- 💬 AI Career Assistant

to create a smart job application workflow.

---

## ✨ Key Features

### 🧠 AI Resume Analyzer

- Upload PDF resumes
- Extract candidate profile automatically
- Analyze:
  - Technical skills
  - Experience level
  - Projects
  - Missing skills
- Generate ATS-based resume score


---

### 🎯 Intelligent Job Matching System

AI evaluates candidate profiles against available jobs.

Matching factors:

- Technical skill compatibility
- Project relevance
- Experience level
- Domain alignment

Outputs:

✔ Match Score  
✔ Apply / Skip Decision  
✔ Matched Skills  
✔ Missing Skills  
✔ Improvement Reason


---

### 🚀 AI Auto Apply System

Automates job applications:

- Finds suitable jobs
- Filters irrelevant opportunities
- Generates personalized application emails
- Sends applications automatically
- Stores application history


---

### 📧 Gmail Automation & HR Tracking

Integrated Gmail API with OAuth 2.0.

Features:

- Send AI-generated emails
- Track recruiter replies
- Classify responses using AI:

```
INTERVIEW
REJECTED
WAITING
OTHER
```

- Update application status automatically


---

### 🤖 AI Career Assistant

Built-in conversational AI assistant powered by LLM.

Can help with:

- Resume improvement
- Interview preparation
- Skill roadmap
- Project suggestions
- Programming doubts
- Career guidance


Includes:

✔ Chat history memory  
✔ Context awareness  
✔ Candidate profile understanding


---

### 📊 Career Analytics Dashboard

Interactive dashboard showing:

- Resume score
- Total applications
- Interview conversion rate
- Application status
- Top skills
- AI improvement suggestions


---

## 🏗️ System Architecture


```
               React Frontend
                     |
                     |
              Node.js Backend
                     |
       -----------------------------
       |                           |
    MongoDB                  FastAPI AI Service
                                   |
                            LangChain Pipeline
                                   |
                              Gemini LLM
                                   |
                           Gmail API OAuth

```


---

## 🛠️ Tech Stack


### Frontend

- React.js
- Tailwind CSS
- Axios
- React Router
- Lucide Icons


### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs


### AI Service

- Python
- FastAPI
- LangChain
- Gemini LLM
- Prompt Engineering


### Integrations

- Gmail API
- Google OAuth 2.0


---

## 📂 Project Structure


```

JobPilot-AI


├── frontend
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│
└── ai-service

    ├── agents
    
    ├── resume_agent.py
    
    ├── job_agent.py
    
    ├── career_agent.py
    
    └── gmail_agent.py

```


---

## 🔥 AI Workflow


### Resume Processing

```

Resume Upload

        ↓

PDF Extraction

        ↓

Gemini LLM Analysis

        ↓

Structured Candidate Profile

        ↓

ATS Score + Suggestions


```


---

### Job Application Flow


```

Candidate Profile

        ↓

AI Job Matching

        ↓

Score Calculation

        ↓

Email Generation

        ↓

Gmail Automation

        ↓

HR Reply Tracking

```


---

## ⚡ Installation


### Clone Repository

```bash
git clone https://github.com/yourusername/JobPilot-AI.git

cd JobPilot-AI
```


---

## Backend Setup


```bash

cd backend

npm install

npm run dev

```


---

## AI Service Setup


```bash

cd ai-service

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload --port 8000

```


---

## Frontend Setup


```bash

cd frontend

npm install

npm run dev

```


---

## 🔐 Environment Variables


### Backend


```env

MONGO_URI=

JWT_SECRET=

GOOGLE_CLIENT_ID=

GOOGLE_CLIENT_SECRET=

```


---

### AI Service


```env

GOOGLE_API_KEY=

GMAIL_REFRESH_TOKEN=

GOOGLE_CLIENT_ID=

GOOGLE_CLIENT_SECRET=

```


---

## 🚀 Future Enhancements


- LinkedIn job integration
- Resume auto optimization
- Multi-user authentication
- Chrome extension
- Advanced AI interview simulator
- Job market analytics


---

## 👨‍💻 Developer


**Aditya Pandey**

Full Stack Developer | AI Enthusiast


---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub.
