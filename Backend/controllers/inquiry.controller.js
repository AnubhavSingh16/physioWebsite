import Patient from "../models/Patient.model.js";

export const inquiryForm = async (req, res) => {

  const { name, phone, date, time, reason } = req.body;

  try {
    const newAppointment = new Patient({ 
      name, 
      phone, 
      date, 
      time, 
      reason 
    });
    
    await newAppointment.save();
    res.status(201).json(newAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
