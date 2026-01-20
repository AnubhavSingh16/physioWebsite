import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserMd } from "@fortawesome/free-solid-svg-icons";
import { useEffect } from "react";

function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const offers = [
    {
      title: "Sports Physiotherapy",
      description:
        "Specialized care for athletes to enhance performance and recovery.",
      explanation:
        "Our sports physiotherapy focuses on injury prevention, rehabilitation, and performance enhancement tailored specifically for athletes of all levels.",
    },
    {
      title: "Advanced Spine Clinic",
      description:
        "Comprehensive assessment and treatment for spinal disorders.",
      explanation:
        "We offer advanced diagnostic techniques and personalized treatment plans to address various spinal conditions, ensuring optimal spinal health.",
    },
    {
      title: "Yoga, Pilates, Aerobics",
      description:
        "Group classes to improve flexibility, strength, and overall wellness.",
      explanation:
        "Join our fitness classes led by qualified instructors to boost your physical and mental well-being through various exercise modalities.",
    },
    {
      title: "Orthopedic Physiotherapy",
      description:
        "Focused rehabilitation for orthopedic injuries and surgeries.",
      explanation:
        "Our orthopedic physiotherapy program aids in the recovery process from surgeries and injuries, restoring mobility and function.",
    },
    {
      title: "Dry Needling / Acupuncture",
      description: "Innovative techniques for pain relief and muscle recovery.",
      explanation:
        "Utilizing dry needling and acupuncture, we target trigger points to alleviate pain and promote healing effectively.",
    },
  ];

  return (
    <>
      <div className="bg-gradient-to-r from-white to-blue-900"></div>
      {/* Header Section */}
      <div className=" text-center py-5">
        <h1 className="text-5xl font-light text-black">About Us</h1>
      </div>

      {/* Main Content */}
      <div className="bg-gradient-to-r from-white to-white py-12">
        {/* Welcome Section */}
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12 p-8">
          {/* Image */}
          <img
            src="./docr.jpg"
            alt="Doctor"
            className="w-full md:w-1/2 max-w-sm rounded-lg shadow-lg border-4 border-white object-cover"
          />
          {/* Text Content */}
          <div className="text-center md:text-left md:w-1/2 font-light">
            <h2 className="text-4xl font-thin text-blue-900 mb-4">
              Welcome to Physio Adviser India
            </h2>
            <p className="text-lg text-gray-700">
              Visitors to Physio Adviser India can expect to find a clean,
              comfortable, and professional environment. Our team of highly
              skilled therapists are experts in providing physiotherapy,
              occupational therapy, and speech therapy services. In addition to
              our Therapy Services, we offer a wide range of amenities and
              resources to help our clients reach their fullest potential. If
              you are looking for a comprehensive therapy center, visit us at
              Physio Adviser India.
            </p>
          </div>
        </div>

        {/* Content with Foreground Image */}
        <div className=" relative container mx-auto flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12 p-8">
          {/* Background Content */}
          <div className="bg-white p-6 rounded-lg  w-full md:w-1/2 z-10 relative font-light">
            <h2 className="text-4xl text-blue-900 font-light mb-6">
              Who Are We?
            </h2>
            <p className="text-lg text-gray-700">
              Physio Adviser India is a team of highly qualified
              physiotherapists in Delhi, providing the highest standards of
              care. Our center, recognized since 2011, offers state-of-the-art
              facilities and personalized care in Neurology, Orthopedics, and
              Sports Physiotherapy. With a comprehensive approach to
              rehabilitation, we ensure that our patients return to their daily
              lives swiftly and confidently.
            </p>
          </div>

          {/* Foreground Image */}
          <img
            src="./sec3.jpg"
            alt="About Us"
            className="w-full md:w-1/2 max-w-sm rounded-lg shadow-lg border-4 border-white object-cover z-10"
          />
        </div>

        <div className="mt-20 container mx-auto px-20 mb-10">
          <div className="flex justify-center px-4">
            <div className="bg-gradient-to-b from-purple-600 to-blue-400 p-10 text-white text-center font-semibold text-4xl lg:text-5xl md:text-4xl sm:text-4xl mb-10 rounded-2xl w-full max-w-4xl">
              Services we provide
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-8 cursor-default">
            {offers.map((offer, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transition transform hover:scale-105 duration-300 border-t-8 border-gray-600"
                style={{ height: "320px" }} // Fixed height for uniform card size
              >
                <div className="p-6 bg-white h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-800 mb-2">
                      {offer.title}
                    </h3>
                    <p className="text-gray-900 text-lg">{offer.description}</p>
                    <p className="text-gray-900 mb-6 text-lg">
                      {offer.explanation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Appointment Button Section */}
        <div className="text-center mt-12 bg-purple-200 py-6">
          <h3 className="text-2xl font-semibold text-purple-900 mb-4">
            Ready to Start Your Journey with Us?
          </h3>
          <p className="text-xl text-gray-900 mb-6">
            Schedule an appointment with our expert physiotherapists today!
          </p>
          <button className="bg-purple-600 text-white px-8 py-2 rounded-2xl shadow-lg hover:bg-purple-700 transition duration-300">
            Book an Appointment
          </button>
        </div>
      </div>
    </>
  );
  
}

export default AboutPage;
