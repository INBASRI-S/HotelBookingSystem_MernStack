# Hotel Booking System (MERN Stack)

A full-stack hotel booking application built using the MERN stack (MongoDB, Express, React, Node.js).

## 🧩 Features

- User authentication (signup, login)
- Browse hotel listings with images
- View detailed hotel information
- Create and manage bookings
- Booking history for users
- Protected routes for authenticated functionality

## 🛠️ Technologies

**Backend:**
- Node.js
- Express
- MongoDB (Mongoose)

**Frontend:**
- React (Vite)
- React Router
- Context API for auth state

## 📁 Project Structure

```
backend/
  controllers/   # route handlers
  models/        # Mongoose schemas
  routes/        # Express routers
  index.js       # server entry point
frontend/
  public/        # static assets
  src/
    components/  # reusable UI pieces
    context/     # React contexts
    pages/       # route components
    data/        # sample data
    App.jsx      # main component
    main.jsx     # ReactDOM render
```

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   # backend
   cd backend
   npm install

   # frontend
   cd ../frontend
   npm install
   ```

2. **Set up environment variables**
   - Create a `.env` file in `backend/` with:
     ```env
     MONGODB_URI=<your-mongo-connection-string>
     JWT_SECRET=<a secret key>
     PORT=5000
     ```

3. **Run the application**
   ```bash
   # start backend server
   cd backend
   npm run dev

   # in another terminal, start frontend
   cd ../frontend
   npm run dev
   ```

4. **Open the app**
   Browse to `http://localhost:3000` (or the port printed by Vite).

## 🔧 Scripts

| Directory | Command        | Description                     |
|-----------|----------------|---------------------------------|
| backend   | `npm run dev`  | Start server with nodemon       |
| frontend  | `npm run dev`  | Start dev server (Vite)         |
| frontend  | `npm run build`| Build production bundle         |

## 📌 Notes

- This project is intended for educational/demo purposes. Change sensitive data before deploying.
- `backend/.env` should never be committed.

## 📦 Deployment

You can deploy the backend to a service like Heroku or Render and the frontend to Netlify, Vercel, or similar. Ensure the frontend API base URL points to your deployed backend.

## 📄 License

This project is released under the MIT License.

---

Happy coding! 😊
