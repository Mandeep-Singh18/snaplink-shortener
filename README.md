# SnapLink - URL Shortener

SnapLink is a modern, high-performance URL shortener allowing users to generate short links with custom aliases, track clicks, and manage their history.

![SnapLink Banner](https://placehold.co/1200x400/1e293b/white?text=SnapLink+URL+Shortener)

## 🚀 Features

- **Shorten URLs**: Instantly convert long URLs into short, shareable codes.
- **Custom Aliases**: Create meaningful vanity URLs (e.g., `snap.link/my-project`).
- **Click Tracking**: Track how many times your link has been visited.
- **History**: Persist your generated links locally so you never lose them.
- **Responsive Design**: Beautiful dark-mode UI built with Tailwind CSS.

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Deployment**: Vercel (Frontend), Render/Railway (Backend)

## 📦 Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
# Create .env file with MONGO_URI and PORT
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/project_url_shortener
BASE_URL=http://localhost:5000/s
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

## 🌍 Deployment Configuration

When deploying to production (Vercel & Render), you must set the following **Environment Variables** in your dashboard settings:

### **Frontend (Vercel)**
- `VITE_API_URL`: The URL of your backend + `/api`.
  - Example: `https://your-backend-app.onrender.com/api`

### **Backend (Render)**
- `MONGO_URI`: Your MongoDB connection string (from Atlas/CosmosDB).
- `BASE_URL`: The base URL for shortened links (usually where your backend is hosted + `/s`).
  - Example: `https://your-backend-app.onrender.com/s`
- `PORT`: `5000` (or leave default if Render assigns one automatically, but code uses 5000 default).

