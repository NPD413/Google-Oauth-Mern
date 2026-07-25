 Google OAuth MERN Authentication

A production-style full-stack authentication system built on the **MERN stack** (MongoDB, Express.js, React, Node.js), enabling users to securely sign in with their **Google account** via **OAuth 2.0** and **Passport.js**. User sessions are managed server-side, and authenticated users are routed to a protected dashboard displaying their Google profile information.

<p align="center">
  <img src="screenshots\frontend.png" >
  <img src="screenshots\dashboard.png">
  <img src="screenshots\mongodb.png">
  <img src="screenshots\jsonobj.png">
  <img src="screenshots\connection.png">
</p>

---

## 🔗 Links

| Resource | Link |
|---|---|
| 🔗 Repository | [github.com/NPD413/google-oauth-mern-authentication](https://github.com/NPD413/google-oauth-mern-authentication) |
| 
| 🐛 Issues | [github.com/NPD413/google-oauth-mern-authentication/issues](https://github.com/NPD413/google-oauth-mern-authentication/issues) |
| 👤 Author | [github.com/NPD413](https://github.com/NPD413) · [LinkedIn](https://www.linkedin.com/in/npdharani04) |

> Replace the repository and live demo links above with your actual URLs before publishing.

---

## 📖 Overview

This project demonstrates a secure, session-based authentication flow using Google as an identity provider — a common real-world pattern for eliminating password management on the client side. It's built to be a clean reference implementation of OAuth 2.0 in a MERN environment, using server-side sessions rather than JWTs for simplicity and security.

## ✨ Features

- 🔐 Google OAuth 2.0 authentication flow via Passport.js
- 🛡️ Session-based authentication (no JWT, no client-side token storage)
- 💾 Persistent user storage in MongoDB Atlas with duplicate-record prevention
- 📷 Displays authenticated user's Google profile picture, name, and email
- 🔒 Protected dashboard route, accessible only to logged-in users
- 🚪 Clean logout flow with full session destruction
- 🎨 Responsive, minimal UI built with React (Vite)

## 🛠️ Tech Stack

**Frontend**
- React.js (Vite)
- React Router DOM
- Axios
- CSS3

**Backend**
- Node.js
- Express.js
- Passport.js (`passport-google-oauth20`)
- express-session
- CORS

**Database**
- MongoDB Atlas
- Mongoose

## 🏗️ Architecture

```
                    ┌──────────────┐        1. Sign in with Google
                    │   React SPA  │ ─────────────────────────────┐
                    │  (Vite, 5173)│                               │
                    └──────┬───────┘                               ▼
                           │                                ┌──────────────┐
                4. Session │◀───────────────────────────────│  Google OAuth │
                   Cookie  │        3. Auth callback         │    Server     │
                           │                                └──────────────┘
                           ▼
                    ┌──────────────┐        5. Find or create user
                    │  Express API │ ─────────────────────────────┐
                    │  (Node, 5000)│                               ▼
                    └──────┬───────┘                        ┌──────────────┐
                           │        6. Persist session       │  MongoDB     │
                           └─────────────────────────────────│  Atlas       │
                                                               └──────────────┘
```

## 📂 Project Structure

```text
Google-OAuth-MERN/
│
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── passport.js        # Passport Google OAuth strategy
│   │
│   ├── models/
│   │   └── User.js            # Mongoose user schema
│   │
│   ├── routes/
│   │   └── auth.js            # Auth routes (login, callback, logout)
│   │
│   ├── .env                   # Environment variables (not committed)
│   ├── package.json
│   └── server.js              # App entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx  # Protected user dashboard
│   │   │   └── Login.jsx      # Login page
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A MongoDB Atlas cluster and connection string
- A Google Cloud project with OAuth 2.0 credentials ([console.cloud.google.com](https://console.cloud.google.com))

### 1. Clone the Repository

```bash
git clone https://github.com/NPD413/google-oauth-mern-authentication.git
cd google-oauth-mern-authentication
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

Backend runs at: `http://localhost:5000`

### 3. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 🔄 Application Workflow

1. User clicks **Continue with Google** on the login page.
2. User authenticates via their Google account.
3. Passport.js verifies the returned Google profile.
4. On first login, the user's details are persisted to MongoDB Atlas; on repeat logins, the existing record is matched (no duplicates).
5. Express Session establishes a secure, server-side session.
6. User is redirected to the protected dashboard.
7. Dashboard displays the user's profile picture, name, and email.
8. **Logout** destroys the session and redirects back to the login page.

## 🔒 Security Notes

- Authentication is fully delegated to Google — no passwords are stored or handled by this application.
- Sessions are managed server-side via `express-session`; no tokens are exposed to or stored in the browser.
- Dashboard and other sensitive routes are gated behind authentication middleware.
- Environment variables (`.env`) hold all secrets and are excluded from version control via `.gitignore`.

## 📦 Dependencies

**Backend:** `express` · `mongoose` · `passport` · `passport-google-oauth20` · `express-session` · `cors` · `dotenv`

**Frontend:** `react` · `react-dom` · `react-router-dom` · `axios` · `vite`

 🗺️ Roadmap

- [ ] Add refresh-token handling for long-lived sessions
- [ ] Add role-based access control
- [ ] Deploy backend and frontend, add live demo link above
- [ ] Add automated tests (Jest / Supertest)

 Contributing

Contributions are welcome. Please open an issue first to discuss what you'd like to change, then submit a pull request.

📄 License

This project was built for educational purposes as part of a MERN stack assignment. Feel free to fork and adapt it.

Author

N P Dharani (Npd)

- GitHub: [@NPD413](https://github.com/NPD413)
- LinkedIn: [npdharani04](https://www.linkedin.com/in/npdharani04)