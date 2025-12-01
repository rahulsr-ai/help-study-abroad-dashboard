🚀 Help Study Abroad – Admin Dashboard

A minimal and clean Admin Dashboard built using Next.js, Material UI (MUI), Zustand, and DummyJSON public APIs.
Perfect for learning admin layouts, authentication, state management, and API fetching.

🛠️ Tech Stack

Next.js 14 (App Router)

MUI (Material UI)
Zustand (State Management)
DummyJSON API
NextAuth.js (Auth Handling)

📦 Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/help-study-abroad-dashboard.git
cd help-study-abroad-dashboard

2️⃣ Install Dependencies
npm install

3️⃣ Create Environment File

Create a new file .env.local in the project root and add:

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-strong-random-secret-string

4️⃣ Run Development Server
npm run dev


Now open 👉 http://localhost:3000

🔐 Login Credentials

This project uses DummyJSON Auth
(POST https://dummyjson.com/auth/login)

Use the test credentials:

username: emilys  
password: emilyspass

📁 Folder Structure
/app
  /dashboard
  /auth
/components
/store (Zustand)
/lib

🧩 Features

✔️ Login Authentication
✔️ Dashboard Layout (Sidebar + AppBar)
✔️ API Fetching from DummyJSON
✔️ Global State using Zustand
✔️ MUI Components + Theming