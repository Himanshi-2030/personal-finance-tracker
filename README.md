# Personal Finance Tracker

A full-stack web app to track income, expenses and a monthly spending limit.

**Live demo:** https://personal-finance-tracker-nu.vercel.app

## Features
- Secure sign up and login (JWT)
- Add income and expenses with categories
- Pie chart and monthly bar chart
- Monthly income setup and spending limit with a red alert
- Recycle bin with restore
- Filter by type, category and date
- Export to CSV
- Light and dark mode
- Installable on phones

## Tech Stack
- Frontend: React (Vite), Tailwind CSS, Context API, Recharts
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Deployment: Vercel (frontend), Render (backend)

## Run Locally
1. In `server`, create a `.env` file with `MONGO_URI` and `JWT_SECRET`
2. Start the backend: `cd server`, `npm install`, `node server.js`
3. Start the frontend: `cd client`, `npm install`, `npm run dev`

## Note
The free backend may take about a minute to wake up on the first visit.

## Screenshots
![Home](screenshots/home.png)
![Charts](screenshots/charts.png)
![Dark mode](screenshots/dark.png)