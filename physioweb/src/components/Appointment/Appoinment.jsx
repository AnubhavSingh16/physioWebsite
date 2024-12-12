import React from "react";
import { useNavigate } from "react-router-dom";

function Appointment() {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate("/book-appointment"); 
  };

  return (
    <div className="flex flex-col md:flex-row justify-center items-center m-4 mt-10 mb-14 h-auto lg:py-16">
      <div className="img md:mr-14 mb-6 md:mb-0 w-full md:w-auto flex justify-center">
        <img
          src="./appointment.jpg"
          alt="Appointment"
          className="max-w-full h-auto object-cover "
        />
      </div>
      <div className="text-center mx-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl mb-4 ">
          We are here for you, <br /> Book your session now
        </h1>

        <button
          onClick={handleNavigation}
          className="bg-gradient-to-tr from-blue-500 to-purple-400  text-white p-3 mt-4 shadow-black rounded-3xl shadow-lg hover:shadow-purple-300 hover:shadow-xl transition-all duration-500 ease-in-out font-light pl-6 pr-6 animate-bounce"
        >
          Schedule Appointment
        </button>
      </div>
    </div>
  );
}

export default Appointment;
