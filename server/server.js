import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from "./routes/userroutes.js";
import postRouter from "./routes/postsRoutes.js";
import chatRouter from "./routes/chatRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import OnlineProfile from "./routes/OnlineProfileRoutes.js";
import axios from "axios"; // for Hugging Face API

const app = express();
const port = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Middlewares
app.use(express.json());
app.use(cookieParser());

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}
const allowedOrigins = ['http://localhost:5173'];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
//app.use(cors())

// ✅ Test route
app.get('/', (req, res) => res.send("API Working fine"));

// ✅ Existing routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/posts', postRouter);
app.use('/api/chat', chatRouter);
app.use('/api/jobs', jobRoutes);
app.use('/api/online-profile', OnlineProfile);
// ✅ Start server
app.listen(port, () => console.log(`🚀 Server started on PORT: ${port}`));
