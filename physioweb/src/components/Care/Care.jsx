import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faStethoscope,
  faChartLine,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Care() {
  return (
    <div className="bg-gradient-to-tr from-purple-400 to-blue-300 py-20 px-6 md:px-16">
      <div className="container mx-auto flex flex-col items-center">
        {/* Top Box */}
        <div className="relative w-full md:w-3/4 bg-black border-4 border-gray-100 shadow-lg rounded-xl px-8 py-12 text-center overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center blur-sm opacity-50"
            style={{ backgroundImage: "url('./backg4.jpg')" }} 
          ></div>

          {/* Text Content */}
          <div className="relative z-10">
            <h1 className="text-3xl lg:text-4xl md:text-3xl sm:text-2xl font-bold text-white mb-6">
              We care about you and your health, and we will do everything.
            </h1>
            <p className="text-white text-xl leading-relaxed mb-6 p-2 lg:px-12 md:px-10 sm:px-6">
              Our mission is to ensure your well-being by providing top-notch
              care, personalized treatment plans, and a network of experienced
              professionals dedicated to your health and happiness.
            </p>
            <Link to="/care">
              <button className="bg-blue-600 text-white rounded-full py-2 px-8 font-medium hover:bg-blue-700 transition duration-300 shadow-md">
                Learn More
              </button>
            </Link>
          </div>
        </div>

        {/* Hanging Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 w-full md:w-3/4 relative">
          {/* Card 1 */}
          <div className="bg-white shadow-xl hover:shadow-purple-800 rounded-2xl p-6 text-center transition-transform duration-300 hover:scale-105 border-t-8 border-purple-700 relative">
          <div className="absolute top-0 left-1/2 transform -translate-y-14 w-1 h-12 bg-gray-600"></div>
            <FontAwesomeIcon
              icon={faClipboard}
              className="text-yellow-500 text-4xl mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2 ">
              Personalized Treatment
            </h3>
            <p className="text-gray-600">
              Receive a fully individualized treatment plan tailored to your
              needs.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-xl hover:shadow-purple-800 rounded-2xl p-6 text-center transition-transform duration-300 hover:scale-105 border-t-8 border-purple-700 relative">
          <div className="absolute top-0 left-1/2 transform -translate-y-14 w-1 h-12 bg-gray-600"></div>
            <FontAwesomeIcon
              icon={faStethoscope}
              className="text-teal-500 text-4xl mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Experienced Staff
            </h3>
            <p className="text-gray-600">
              Our highly trained professionals are here to help you achieve your
              health goals.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-xl hover:shadow-purple-800 rounded-2xl p-6 text-center transition-transform duration-300 hover:scale-105 border-t-8 border-purple-700 relative">
            <div className="absolute top-0 left-1/2 transform -translate-y-9 w-1 h-8 bg-gray-600"></div>
            <FontAwesomeIcon
              icon={faChartLine}
              className="text-emerald-500 text-4xl mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Practitioners Network
            </h3>
            <p className="text-gray-600">
              We collaborate with your health practitioners for the best
              outcomes.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-xl hover:shadow-purple-800  rounded-2xl p-6 text-center transition-transform duration-300 hover:scale-105 border-t-8 border-purple-700 relative">
            <div className="absolute top-0 left-1/2 transform -translate-y-9 w-1 h-8 bg-gray-600"></div>
            <FontAwesomeIcon
              icon={faTrophy}
              className="text-yellow-500 text-4xl mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Therapy Goals
            </h3>
            <p className="text-gray-600">
              Setting achievable goals ensures success and satisfaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Care;
