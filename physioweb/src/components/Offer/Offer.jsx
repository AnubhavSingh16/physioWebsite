import React from "react";
import "./Offer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Offer() {
  return (
    <div className="lg:py-20 flex flex-col md:flex-row items-center bg-gradient-to-r from-gray-300 to-gray-100 p-10 space-y-6 md:space-y-0 md:space-x-6 justify-center">
      {/* Image Section */}
      <div className="flex justify-end md:order-1 order-2 mt-6 md:mt-0 w-full md:w-1/2 pr-5">
        <img
          className="w-auto lg:h-96 sm:h-80 md:h-72 border-blue-400 shadow-lg shadow-blue-400"
          src="/sec1.jpg"
          alt="Offer Image"
        />
      </div>

      {/* Text Section */}
      <div className="w-full md:w-1/2 text-left font-light md:order-2 order-1 mt-6 md:mt-0 p-4">
        <h1 className="text-3xl md:text-5xl font-light mb-4">What We Offer?</h1>
        <p className="text-base md:text-lg mb-4">
          We are the Best Physiotherapy, Chiropractic, and Osteopathy Service
          Provider in Delhi-NCR.
          <br />
          PhysioAdviserIndia introduced the concept of 'Advance Physiotherapy
          and Rehabilitation.'
        </p>

        <div className="space-y-2">
          {[
            "Sports Physiotherapy",
            "Advanced Spine Clinic",
            "Yoga, Pilates, Aerobics",
            "Orthopedic Physiotherapy",
            "Dry Needling / Acupuncture",
          ].map((service, index) => (
            <div key={index} className="flex items-center animate-bounce">
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="mr-2 text-blue-600 "
              />
              {service}
            </div>
          ))}
        </div>

        {/* Call to Action button */}
        <div className="mt-4">
          <Link to="/all-offers">
            <button className="bg-blue-500 text-white rounded-full py-2 px-6 font-light border-2 border-transparent hover:bg-white hover:border-blue-600 hover:text-black transition duration-300">
              Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Offer;
