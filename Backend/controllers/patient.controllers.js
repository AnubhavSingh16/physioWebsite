
import Patient from "../models/Patient.model.js";

export const patients = async (req, res) => {

    try {
        const patients = await Patient.find({}).sort({ createdAt: -1 });
        res.status(200).json(patients);
      } catch (error) {
        res.status(500).json({ message: 'Error fetching patients' });
      }
};
   
export const searchPatient = async (req, res) => {
 
const { name, phone } = req.body; 
try {
  const query = {};
  if (name) query.name = { $regex: name, $options: 'i' }; 
  if (phone) query.phone = phone; 
 
  const patients = await Patient.find(query).sort({ date: -1 }); 
  res.json(patients);
  
} catch (error) {
  console.error('Error searching patients:', error);
  res.status(500).json({ error: 'Server error' });

}
};

export const deletePatient = async (req, res) => {

const { id } = req.params;

try {
  const deletedPatient = await Patient.findByIdAndDelete(id);
  
  if (!deletedPatient) {
    return res.status(404).json({ message: 'Patient not found' });
  }
  
  res.status(200).json({ message: 'Patient deleted successfully' });
} catch (error) {
  res.status(500).json({ message: 'Error deleting patient' });
}
};


export const updatePatient = async (req, res) => {
const { id } = req.params;
const { status } = req.body;

try {
  const updatedPatient = await Patient.findByIdAndUpdate(
    id,
    { status },
    { new: true } 
  );

  if (!updatedPatient) {
    return res.status(404).json({ message: 'Patient not found' });
  }

  res.status(200).json(updatedPatient);
} catch (error) {
  res.status(500).json({ message: 'Error updating patient', error });
}
};