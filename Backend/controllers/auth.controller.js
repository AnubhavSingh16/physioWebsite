import Admin from "../models/Admin.model.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const adminLogin = async (req, res) => {

const { email, password } = req.body;

try {
  
  const admin = await Admin.findOne({ email });
  if (!admin) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: admin._id, email: admin.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' } 
  );
  
  res.status(200).json({
  message: 'Successfully logged in',
  token: token
});

} catch (error) {
  console.error("Error during login:", error);
  res.status(500).json({ message: 'Server error' });
}

};