# PDF Compression Web App

A fullstack web application for compressing PDF files directly in the browser with server-side processing. This project mimics core functionality of tools like iLovePDF or SmallPDF, built with a modern frontend stack and a custom backend.

---

## ✨ Features

- Upload PDF files via web interface
- Compress PDF using server-side engine
- Compression modes:

  - **Safe**: uses **qpdf** (lossless, preserves quality)
  - **Balanced**: optimized compression with moderate quality reduction
  - **Max**: uses **Ghostscript** (maximum size reduction)

- Download compressed PDF
- File validation and error handling
- Temporary file cleanup after processing

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- HTML5 & CSS3
- Fetch API

### Backend

- Node.js
- Express.js
- Ghostscript (PDF compression – max mode)
- qpdf (PDF compression – safe mode)
- Multer (file upload handling)

---

## 📜 Available Scripts

This project runs **frontend (Vite)** and **backend (Express)** in a single workspace using `concurrently`.

```json
{
  "dev": "Run frontend and backend together",
  "dev:vite": "Run Vite frontend",
  "dev:server": "Run backend with tsx watch",
  "build": "Type-check and build frontend",
  "preview": "Preview production build",
  "lint": "Run ESLint",
  "server": "Run backend without watch"
}
```

### Common Commands

```bash
pnpm run dev        # Run frontend + backend concurrently
pnpm run dev:vite  # Run frontend only
pnpm run dev:server # Run backend only (watch mode)
pnpm run build     # Build frontend for production
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js >= 18
- Ghostscript installed
- Qpdf installed

---

### 1️⃣ Clone Repository

```bash
git clone https://github.com/azharluthfi14/pdf-compressor.git
cd pdf-compressor
```

---

### 2️⃣ Install Dependencies

```bash
pnpm install
```

---

### 3️⃣ Run Development Server

```bash
pnpm run dev
```

This will start:

- Frontend (Vite): `http://localhost:5173`
- Backend (Express): `http://localhost:3001`

**Request**

- `file`: PDF file
- `mode`: compression mode (`safe | balanced | max`)

**Response**

- Compressed PDF file

---

## 🔐 Security Notes

- Only accepts `.pdf` file type
- File size limit enforced
- Temporary files removed after processing
- No files stored permanently on server

---

## 🚀 Future Improvements

- Progress indicator during compression
- Job queue for large files
- Docker support
- Cloud storage integration (S3-compatible)
- Automatic engine selection based on file size
