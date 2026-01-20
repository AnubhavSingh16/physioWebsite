import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MyContext from "../Context/myContext";
import Footer from "../components/Footer/Footer";
import { useEffect } from "react";

const BookAppointment = () => {

  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);

  const { setPatients, setIsPatientCreated } = useContext(MyContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    reason: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Update form data
    setFormData({ ...formData, [name]: value });

    // Validate inputs
    if (name === "name") {
      if (!/^[a-zA-Z\s]+$/.test(value)) {
        setErrors((prev) => ({ ...prev, name: "Name must contain only letters." }));
      } else {
        setErrors((prev) => ({ ...prev, name: "" }));
      }
    }

    if (name === "phone") {
      if (!/^\d+$/.test(value)) {
        setErrors((prev) => ({ ...prev, phone: "Phone number must contain only numbers." }));
      } else {
        setErrors((prev) => ({ ...prev, phone: "" }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check for errors before submitting
    if (errors.name || errors.phone) {
      console.error("Please fix the errors before submitting.");
      return;
    }

    try {
      const response = await axios.post("/api/inquiry/create-inquiry", formData);

      if (response.status === 201) {
        console.log("Inquiry booked:", response.data);

        // Add the new patient to the context at the top
        setPatients((prevPatients) => [
          {
            name: formData.name,
            phone: formData.phone,
            date: formData.date,
            time: formData.time,
            reason: formData.reason,
          },
          ...prevPatients, // Prepend the existing patients
        ]);

        setIsPatientCreated(true);
        navigate("/confirmation-appointment");
      } else {
        console.error("Failed to book appointment");
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
    }
  };

  return (
    <>
      <header className="bg-slate-300 py-4 text-center">
        <h1 className="text-4xl text-black font-light">Appoitment Form</h1>
        <p className="text-black mt-2 font-semibold">We are here for you</p>
      </header>

      <div className="min-h-screen flex justify-evenly items-center bg-white py-8">
        <div className="bg-white p-8 rounded-lg shadow-lg shadow-black w-full max-w-2xl lg:max-w-lg mx-auto lg:w-1/2">
          <h2 className="text-3xl font-semibold mb-6 text-center text-gray-700"></h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex space-x-4">
              <div className="w-96">
                <label className="block mb-2 text-gray-700" htmlFor="name">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                  required
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>

              <div className="w-52">
                <label className="block mb-2 text-gray-700" htmlFor="phone">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                  required
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              </div>
            </div>

            <div className="mb-4">
              <label className="block mb-2 text-gray-700" htmlFor="date">
                Preferred Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 text-gray-700" htmlFor="time">
                Preferred Time
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 text-gray-700" htmlFor="reason">
                Reason for Appointment
              </label>
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                rows="4"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"
            >
              Book Appointment
            </button>
          </form>
        </div>

        <div className="hidden lg:block w-1/2">
          <img
            src="./appointment.jpg"
            alt="Doctor appointment"
            className="object-cover rounded-lg"
          />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BookAppointment;
