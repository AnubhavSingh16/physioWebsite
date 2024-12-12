import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  date: {
    type: Date,
    required: false,
  },
  time: {
    type: String,
  },
  reason: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ['Resolved', 'Not Resolved', 'Under Process'],
    default: 'Not Resolved', // Default status
  },
}, { timestamps: true });

const Patient = mongoose.model('Patient', patientSchema);

export default Patient;
