# CogIn

### AI-Powered Learning Platform

CogIn is an AI-powered learning platform that transforms PDF study material into interactive learning resources using Google Gemini AI.

Upload a PDF, choose the number and difficulty of questions, and CogIn generates AI-powered flashcards that can be studied and tested through dedicated Study and Quiz modes.

## 🚀 Live Demo

**[Visit CogIn](https://coginai.netlify.app)**

**[View Source Code](https://github.com/adarshas-dev/cognitive-ai)**

---

## ✨ Features

### 🔐 User Authentication

- User registration and login
- Email verification using OTP
- JWT-based authentication
- Protected API endpoints
- Forgot password and password reset using email OTP
- Secure password hashing
- Profile management

### 📄 PDF Upload

- Upload PDF study material
- PDF processing on the backend
- User-specific document management
- Document search
- Delete uploaded documents
- Recent document tracking

### 🤖 AI Flashcard Generation

- Generate flashcards from uploaded PDF content
- Powered by Google Gemini AI
- Select the number of questions
- Select question difficulty
- AI-generated questions and answers
- Automatic flashcard generation workflow

### 📚 Study Mode

- Interactive flashcard-based learning
- Review generated questions and answers
- Navigate through study material
- Focused learning experience

### 📝 Quiz Mode

- Take quizzes generated from study material
- Track correct and incorrect answers
- Calculate quiz scores
- Store completed quiz attempts
- View quiz history

### 📊 Progress Tracking

- Track learning activity
- View quiz scores
- Monitor completed quizzes
- Review previous quiz attempts
- Dashboard statistics

### 🗂️ Document Management

- View uploaded documents
- Search documents
- Delete documents
- View recent documents
- Access individual documents and their generated learning content

---

## 🖥️ Screenshots

### Dashboard

![CogIn Dashboard](screenshots/dashboard.png)

### Upload & AI Generation

![CogIn Upload](screenshots/upload.png)

### Study Mode

![CogIn Study Mode](screenshots/study.png) 

![CogIn Study Mode - Answer](screenshots/study-answer.png)

### Quiz Mode

![CogIn Quiz Mode](screenshots/quiz-mode.png)

### Quizzes

![CogIn Quizzes](screenshots/quizzes.png)

### Flashcards

![CogIn Flashcards](screenshots/flashcards.png)

---

## 🏗️ Application Architecture

```text
                        ┌─────────────────────┐
                        │      CogIn User     │
                        └──────────┬──────────┘
                                   │
                                   ▼
                        ┌─────────────────────┐
                        │   React + Vite      │
                        │      Frontend       │
                        └──────────┬──────────┘
                                   │ REST API
                                   ▼
                        ┌─────────────────────┐
                        │    Spring Boot      │
                        │       Backend       │
                        └──────┬──────┬───────┘
                               │      │
                 ┌─────────────┘      └─────────────┐
                 ▼                                   ▼
        ┌─────────────────┐                 ┌─────────────────┐
        │    MySQL DB     │                 │  Google Gemini  │
        │      Aiven      │                 │       AI        │
        └─────────────────┘                 └─────────────────┘

                         ┌─────────────────┐
                         │   Gmail SMTP    │
                         │  Email / OTP    │
                         └─────────────────┘