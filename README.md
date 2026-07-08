# 📢 Reno Notice Board

A modern, responsive Notice Board web application built with **Next.js**, **React**, **Prisma ORM**, **MySQL (TiDB Cloud)**, and **Tailwind CSS**.

The application enables administrators to manage campus announcements through a complete CRUD (Create, Read, Update, Delete) workflow with a clean and responsive user interface.

---

## 🚀 Features

- ✅ Create new notices
- ✅ View all notices
- ✅ Update existing notices
- ✅ Delete notices with confirmation
- ✅ Search notices by title or description
- ✅ Filter notices by category
- ✅ Responsive design for desktop and mobile
- ✅ Server-side validation using API Routes
- ✅ Persistent storage using Prisma + TiDB Cloud
- ✅ Optional image URL support
- ✅ Urgent notices displayed with higher priority
- ✅ Modern dashboard interface
- ✅ Toast notifications for user actions

---

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- Tailwind CSS
- React Icons
- React Hot Toast

### Backend
- Next.js API Routes
- Prisma ORM

### Database
- TiDB Cloud (MySQL)

### Authentication
- Clerk Authentication (optional)

---

# 📂 Project Structure

```
reno-notice-board/
│
├── components/
│   ├── Dashboard/
│   ├── Notice/
│   ├── UI/
│
├── hooks/
│
├── pages/
│   ├── api/
│   ├── index.js
│   ├── _app.js
│
├── prisma/
│   ├── schema.prisma
│
├── styles/
│   ├── globals.css
│
├── public/
│
├── package.json
└── README.md
```

---

# ⚙️ How to Run the Project Locally

## 1. Clone the repository

```bash
git clone https://github.com/harshitaojha123/Reno-noice-board.git
```

---

## 2. Navigate into the project

```bash
cd Reno-noice-board
```

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Configure environment variables

Create a `.env` file in the project root.

Example:

```env
DATABASE_URL="YOUR_DATABASE_URL"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="YOUR_KEY"
CLERK_SECRET_KEY="YOUR_SECRET"
```

---

## 5. Generate Prisma Client

```bash
npx prisma generate
```

---

## 6. Push database schema

```bash
npx prisma db push
```

---

## 7. Start the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🗄 Database

This project uses **Prisma ORM** connected to a **TiDB Cloud MySQL** database.

Schema includes:

- Title
- Body
- Category
- Priority
- Publish Date
- Image URL
- Created At

---

# 🔌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/notices | Fetch all notices |
| POST | /api/notices | Create a notice |
| PUT | /api/notices/:id | Update a notice |
| DELETE | /api/notices/:id | Delete a notice |

---

# ✅ Validation

Server-side validation is implemented inside the API routes.

The following validations are performed:

- Title is required
- Body is required
- Category must be valid
- Priority must be valid
- Publish Date must be a valid date

---

# 📱 Responsive Design

The application is fully responsive and works on:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

# 🔒 Authentication

Clerk Authentication is integrated (or prepared for integration) to support:

- User Sign In
- User Sign Up
- User Session Management
- Logout
- Display authenticated user's information

---

# 🚀 Deployment

The project is deployed using **Vercel**.

Deployment steps:

1. Push project to GitHub
2. Import repository into Vercel
3. Configure environment variables
4. Deploy

---

# 📌 Future Improvements

Given more time, I would improve the project by:

- Implementing image upload using Cloudinary instead of image URLs.
- Adding pagination and advanced search.
- Supporting rich-text notice formatting.
- Implementing role-based authentication (Admin/User).
- Adding notice expiration and scheduling.
- Improving accessibility (WCAG compliance).
- Adding unit and integration tests.
- Implementing optimistic UI updates and caching.
- Adding analytics for notice views.
- Enhancing dashboard statistics with real-time data.

---

# 🤖 AI Usage

AI tools were used to improve development productivity and code quality.

They assisted with:

- UI/UX brainstorming
- React component structuring
- Tailwind CSS styling suggestions
- Prisma schema refinement
- API route design
- Debugging runtime and build errors
- Improving responsive layouts
- Documentation writing (README)

All application architecture, integration, testing, debugging, and final implementation decisions were reviewed and completed manually.

---

# 👩‍💻 Author

**Harshita Ojha**

GitHub:
https://github.com/harshitaojha123

---

## 📄 License

This project was developed as part of the **Reno Platforms Web Development Assignment**.
