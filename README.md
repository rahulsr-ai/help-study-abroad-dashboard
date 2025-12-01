🚀 Help Study Abroad – Admin Dashboard

A minimal and clean admin dashboard built with Next.js, Material UI (MUI), Zustand, NextAuth.js, and DummyJSON public APIs. Perfect for practicing admin layouts, authentication, state management, and API integration.

🛠️ Tech Stack

Next.js (App Router)
Material UI (MUI)
Zustand (state management)
NextAuth.js (credentials auth)
DummyJSON REST API


📦 Installation & Setup

1️⃣ Clone the repository

git clone https://github.com/your-username/help-study-abroad-dashboard.git
cd help-study-abroad-dashboard


2️⃣ Install dependencies

npm install

3️⃣ Environment variables

In Project root create .env.local file

NEXTAUTH_URL=http://localhost:3000

NEXTAUTH_SECRET=your-strong-random-secret-string

4️⃣ Run development server

npm run dev

Open http://localhost:3000

🔐 Login credentials

Project Use DummyJSON auth (POST https://dummyjson.com/auth/login) .

Test user:

username: emilys

password: emilyspass

📁 Folder structure (high-level)

/app

/login

/dashboard

/users

/products

/components (UI + Protected wrapper)

/store (Zustand stores)

/lib (auth config, helpers)

🧩 Key features

MUI-based admin login with DummyJSON auth

Protected dashboard routes with NextAuth + Zustand token state

Users list with pagination, filter, and detail page

Products grid with search, category filter, pagination, and detail view

Simple client-side caching for product list results