import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import bookRoutes from './routes/bookRoutes.js';
import { connectDB } from "./config/db.js";// Import the database connection function from db.js

dotenv.config(); // Load environment variables

const app = express();


// Middleware
app.use(express.json()); // For parsing application/json
app.use(cors());
// Connect to MongoDB
connectDB();
  

// Routes
app.use('/api/books', bookRoutes); // Use the book routes under /api/books

// Start the server
const PORT=5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});