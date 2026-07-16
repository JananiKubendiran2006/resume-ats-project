# 📄 AI Resume ATS Analyzer

An AI-powered full-stack web application that analyzes resumes against job descriptions, calculates an ATS (Applicant Tracking System) compatibility score, and provides AI-generated suggestions to improve your resume using Google's Gemini AI.

**🔗 Live Demo:** [resume-ats-project-iota.vercel.app](https://resume-ats-project-iota.vercel.app)

---

## ✨ Features

- 🔐 **User Authentication** — Secure register/login system using JWT
- 📤 **Resume Upload** — Upload resumes in PDF format
- 📝 **Job Description Matching** — Paste any job description to compare against
- 📊 **ATS Score** — Instant keyword-based compatibility score
- 🤖 **AI-Powered Analysis** — Gemini AI generates:
  - Match score
  - Missing skills
  - Strengths
  - Improvement suggestions
  - Improved bullet points for your resume
- 🎨 **Premium Dark UI** — Clean, modern, responsive design

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- CSS (custom dark theme)

### Backend
- Node.js + Express
- MongoDB (Atlas) + Mongoose
- JWT Authentication
- Multer (file uploads)
- pdfjs-dist (PDF text extraction)
- Google Gemini API (AI analysis)

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## 📁 Project Structure

```
resume-ats-project/
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       │   ├── Navbar/
│       │   ├── Home/
│       │   ├── Register/
│       │   ├── Login/
│       │   └── YourResumes/
│       ├── config.js       # API URL config
│       └── App.jsx
│
└── server/                 # Node.js backend
    ├── controllers/
    │   ├── authController.js
    │   └── resumeController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── upload.js
    ├── models/
    │   ├── User.js
    │   └── Resume.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── resumeRoutes.js
    ├── utils/
    │   ├── aiAnalyzer.js
    │   ├── atsScore.js
    │   ├── keywordExtractor.js
    │   └── resumeParser.js
    └── server.js
```

---

## 🚀 Getting Started (Run Locally)

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the repository
```bash
git clone https://github.com/JananiKubendiran2006/resume-ats-project.git
cd resume-ats-project
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside `server/` with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Run the backend:
```bash
node server.js
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`
Backend runs on `http://localhost:5000`

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive JWT token |
| POST | `/resume/upload` | Upload and parse resume PDF |
| POST | `/resume/analyze` | Analyze resume against job description |

---

## 🖼️ Screenshots
<img width="1397" height="917" alt="Screenshot 2026-07-16 123322" src="https://github.com/user-attachments/assets/70ae8fe9-50eb-4475-a9fb-ae2097aad595" />
<img width="1402" height="908" alt="Screenshot 2026-07-16 123342" src="https://github.com/user-attachments/assets/a9ef1d9b-94e0-4ca5-b728-47da3b27e033" />
<img width="1403" height="906" alt="Screenshot 2026-07-16 123508" src="https://github.com/user-attachments/assets/ac5d4c78-cb3d-4bf0-a498-276a792c6f3b" />


---

## 📌 Future Improvements

- Resume analysis history dashboard
- Downloadable PDF report of AI suggestions
- Multiple resume version comparison
- Light/Dark theme toggle

---

## 👩‍💻 Author

**Janani K**
[GitHub](https://github.com/JananiKubendiran2006)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
