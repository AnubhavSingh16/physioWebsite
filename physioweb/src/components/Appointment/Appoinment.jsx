// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Appointment() {
//   const navigate = useNavigate();

//   const handleNavigation = () => {
//     navigate("/book-appointment"); 
//   };

//   return (
//     <div className="flex flex-col md:flex-row justify-center items-center m-4 mt-10 mb-14 h-auto lg:py-16">
//       <div className="img md:mr-14 mb-6 md:mb-0 w-full md:w-auto flex justify-center">
//         <img
//           src="./appointment.jpg"
//           alt="Appointment"
//           className="max-w-full h-auto object-cover "
//         />
//       </div>
//       <div className="text-center mx-4">
//         <h1 className="text-2xl sm:text-3xl md:text-4xl mb-4 ">
//           We are here for you, <br /> Book your session now
//         </h1>

//         <button
//           onClick={handleNavigation}
//           className="bg-gradient-to-tr from-blue-500 to-purple-400  text-white p-3 mt-4 shadow-black rounded-3xl shadow-lg hover:shadow-purple-300 hover:shadow-xl transition-all duration-500 ease-in-out font-light pl-6 pr-6 animate-bounce"
//         >
//           Schedule Appointment
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Appointment;

import React from "react";
import { useNavigate } from "react-router-dom";

function Appointment() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row justify-center items-center m-4 mt-10 mb-14 h-auto lg:py-16 bg-[#3f1457] rounded-3xl px-8 py-12 shadow-xl shadow-purple-200">

      {/* Image */}
      <div className="md:mr-14 mb-6 md:mb-0 w-full md:w-auto flex justify-center">
        <img
          src="./appointment.jpg"
          alt="Appointment"
          className="max-w-full h-auto object-cover rounded-2xl shadow-lg shadow-black/20"
        />
      </div>

      {/* Text */}
      <div className="text-center mx-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl mb-4 font-bold text-white leading-snug">
          We are here for you, <br />
          <span className="text-purple-100">Book your session now</span>
        </h1>
        <p className="text-white/70 text-sm md:text-base mb-6 max-w-xs mx-auto">
          Quick, easy booking for your personalised physiotherapy session.
        </p>
        <button
          onClick={() => navigate("/book-appointment")}
          className="bg-white text-purple-700 font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          Schedule Appointment
        </button>
      </div>

    </div>
  );
}

export default Appointment;