# Saish Sagvekar Portfolio & CMS

A high-end, cinematic personal portfolio built with the MERN stack. This project features a modern, editorial design with fluid animations, a functional contact system, and a secure administrative dashboard for managing inquiries.

![Portfolio Preview](frontend/src/assets/hero.png)

## 🌟 Features

- **Cinematic UI/UX:** Modern editorial design with oversized typography, fluid scroll-reveal animations, and custom page transitions.
- **Dynamic Contact System:** A production-ready contact form that persists messages to MongoDB and sends real-time email notifications via Nodemailer.
- **Secure Admin Panel:** A private dashboard (`/admin`) for viewing and managing contact inquiries, protected by JWT authentication.
- **Responsive Design:** Fully optimized for all screen sizes, from mobile devices to large desktop monitors.
- **Architecture:** Clean separation of concerns between the React frontend and Node.js/Express backend.

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- React Router Dom v7
- Vanilla CSS (Custom Design System)
- Framer Motion (Implicit via custom animations)

**Backend:**
- Node.js & Express
- MongoDB (via Mongoose)
- JWT (JSON Web Tokens) for Security
- Nodemailer for SMTP Email Transport

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine.
- A MongoDB Atlas account and cluster.
- A Gmail account (for email notifications).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sa7sh/Portfolio.git
   cd Portfolio
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   # Create a .env file based on .env.example
   npm run dev
   ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   # Create a .env.local file based on .env.example
   npm run dev
   ```

## 🔐 Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|----------|-------------|
| `PORT` | Port number for the server (default: 5000) |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for token signing |
| `EMAIL_USER` | Gmail address for sending notifications |
| `EMAIL_PASS` | Gmail App Password (16 characters) |
| `RECEIVER_EMAIL` | The email address that will receive inquiries |

### Frontend (`frontend/.env.local`)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | URL of your deployed backend API |

## 📦 Deployment

### Backend (Render/Railway)
1. Set the root directory to `backend`.
2. Set build command to `npm install`.
3. Set start command to `node server.js`.
4. Add all environment variables in the dashboard settings.

### Frontend (Vercel/Netlify)
1. Set the root directory to `frontend`.
2. Set build command to `npm run build`.
3. Set output directory to `dist`.
4. Add `VITE_API_URL` pointing to your live backend URL.

## 👨‍💻 Author
**Saish Sagvekar**
- GitHub: [@sa7sh](https://github.com/sa7sh)
- LinkedIn: [Saish Sagvekar](https://www.linkedin.com/in/saish-sagvekar-678100376/)
