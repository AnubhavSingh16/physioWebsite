import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faPlane,
  faPaperPlane,
  faCircle,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer/Footer";
import { useEffect } from "react";

function ContactusPage() {

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on mount
  }, []);

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  
  

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="relative">
          <img
            src="./service4.jpg"
            alt="hero background"
            className="w-full h-64 md:h-96 object-cover opacity-50"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 flex flex-col justify-center items-center text-center text-white p-4">
            <h1 className="text-4xl font-bold">Connect with Our Medical Team for Your Queries</h1>
            <p className="mt-4 max-w-2xl text-2xl">
              We would love to resolve all your douts and provide you best
              service
            </p>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="max-w-6xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-2 gap-8 ">
          {/* Contact Options */}
          <div className="space-y-8">
            {/* Call Us Section */}

            <p className="text-2xl border-2  p-8 shadow-md shadow-blue-500 rounded-2xl">
              <span className="flex items-start mb-4">
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-xl text-blue-700 mr-2"
                />
                <span>
                  We understand that our patients may face some issues, we are
                  here for you.
                </span>
              </span>
              <span className="flex items-start">
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-xl text-blue-700 mr-2"
                />
                <span>
                  Feel free to contact us anytime, we will try our best to
                  resolve your queries anytime soon.
                </span>
              </span>
            </p>

            <div className="p-6 bg-blue-50 shadow-lg rounded-2xl hover:scale-105  duration-300 ">
              <div className="flex gap-6 items-center">
                {/* Phone icon on the left side */}
                <div className="text-blue-700 text-4xl">
                  <FontAwesomeIcon icon={faPhone} />
                </div>

                {/* Text and number on the right side */}
                <div className="p-1">
                  <h2 className="text-2xl font-bold ">
                    Call us directly at :{" "}
                  </h2>
                  <p className="mt-1 text-black text-2xl">+91-000000</p>
                </div>
              </div>
            </div>
            {/* Chat With Us Section */}
            <div className="p-6 bg-blue-50 shadow-lg rounded-2xl hover:scale-105  duration-300 transition-transform">
              <div className="flex gap-6 items-center">
                {/* Mail icon on the left side */}
                <div className="text-blue-700 text-4xl">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>

                {/* Text and email on the right side */}
                <div className="p-1">
                  <h2 className="text-2xl font-bold ">Email us at :</h2>
                  <p className="mt-1 text-xl">mail@admin</p>
                </div>
              </div>
            </div>
          </div>

          {/* Meeting Booking Form */}
          <div className="p-6 bg-white shadow-md shadow-black rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">
              Reach us through message
            </h2>
            <p className="mb-6 text-lg">
            Send us your message, and we will respond as soon as possible. We’re here to assist you with any questions or concerns
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="YOUR NAME*"
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                setValue={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="PHONE NUMBER*"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  setValue={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="EMAIL*"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  setValue={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </div>

              <textarea
                type="text"
                placeholder="MESSAGE"
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                setValue={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-md font-semibold hover:bg-blue-600 text-lg"
              >
                Send
                <FontAwesomeIcon icon={faPaperPlane} className="ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer/>
    </>
  );
}

export default ContactusPage;
