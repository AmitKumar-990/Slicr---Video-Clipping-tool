# 🎬 Slicr — Video Clipping Web App

Slicr is a web application that allows users to upload a video, split it into multiple clips based on a chosen duration, preview them, and download the results.

---

## 🚀 Features

### 📤 Upload

* Drag & drop video upload
* Supports large files (up to ~2GB)
* File validation (format, size, duration limit)

### ✂️ Video Processing

* Split video into equal-length clips
* Adjustable clip duration (slider + manual input)
* Server-side processing using FFmpeg

### 📊 Progress Tracking

* Poll-based progress tracking
* Processing status indicator

### 🎞 Clip Preview

* Grid layout of generated clips
* Hover preview (auto-play)
* Clip time ranges shown (e.g., 00:00–01:00)

### 📥 Download

* Download individual clips
* Download all clips as ZIP

### 🎨 UI

* Custom color palette
* Responsive layout
* Skeleton loaders during processing

---

## 🏗 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* FFmpeg (via fluent-ffmpeg)

### Database

* MongoDB (used for job progress tracking)

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```bash id="clone"
git clone https://github.com/yourusername/slicr.git
cd slicr
```

---

### 2️⃣ Install dependencies

#### Client

```bash id="client-install"
cd client
npm install
```

#### Server

```bash id="server-install"
cd ../server
npm install
```

---

### 3️⃣ Setup environment variables

Create `.env` inside `/server`:

```env id="env"
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

### 4️⃣ Run the project

#### Start backend

```bash id="backend-run"
npm run dev
```

#### Start frontend

```bash id="frontend-run"
cd ../client
npm run dev
```

---

## 🌐 API Endpoints

### Upload Video

```id="upload"
POST /upload
```

### Process Video

```id="process"
POST /process
```

### Get Progress

```id="progress"
GET /process/progress?jobId=YOUR_JOB_ID
```

### Download All Clips

```id="download"
GET /process/download-all
```

---

## 🔄 Workflow

1. User uploads a video
2. Server stores file locally (`/uploads`)
3. User selects clip duration
4. FFmpeg splits video into clips (`/clips`)
5. Progress is tracked and updated
6. Clips are displayed in UI
7. User downloads clips

---

## 📦 Storage Strategy

* Uploaded videos → `/uploads`
* Generated clips → `/clips`
* MongoDB → stores job progress only (not files)

---

## ⚠️ Current Limitations

* No background queue system (processing is direct)
* Files stored locally (not cloud)
* No authentication system
* Large file handling depends on server capacity

---

## 🚀 Future Improvements

* Job queue system (Bull + Redis)
* WebSocket-based real-time progress
* User authentication
* Clip trimming (custom start/end selection)

---

## 💡 Author

Amit
Built with ❤️ using React, Node.js & FFmpeg
