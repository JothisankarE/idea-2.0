# Smart Dustbin Dashboard

A premium, real-time dashboard for monitoring smart dustbin sensors (Weight, Fill Level, Humidity, Person Distance).

## Features
- **Real-time Monitoring**: Live updates every 3 seconds.
- **Visual Analytics**: Charts for weight and humidity trends.
- **Camera Feed**: Simulated camera view with object detection overlays.
- **Smart Alerts**: Visual indicators for critical fill levels/proximity.
- **Glassmorphism Design**: Modern, sleek dark UI.

## Setup

1. **Backend** (running on port 5000):
   ```bash
   cd server
   npm install
   # Create .env with MONGO_URI if using Atlas, otherwise defaults to local/simulation
   npm run dev
   ```

2. **Frontend** (running on port 5173):
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Tech Stack
- MongoDB, Express, React, Node.js (MERN)
- Vite (Build Tool)
- Recharts (Data Visualization)
- Lucide React (Icons)
