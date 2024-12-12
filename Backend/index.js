import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import Admin from './models/Admin.model.js';
import patientRoutes from "./routes/patient.route.js";
import inquiryRoutes from "./routes/inquiry.route.js";
import authRoute from "./routes/auth.route.js";
import bcrypt from 'bcrypt';

dotenv.config(); 

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO)
  .then(() => {
    console.log('Connected to MongoDB!');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });


app.use("/api/patient", patientRoutes);
app.use("/api/inquiry", inquiryRoutes);
app.use("/api/admin", authRoute);

// Register route
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new admin
    const newAdmin = new Admin({ email, password: hashedPassword });
    await newAdmin.save();

    res.status(201).json({ message: 'Admin registered successfully!' });
  } catch (error) {
    console.error("Error registering admin:", error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(5000, () => {
  console.log('Server is running on port 5000!');
});
