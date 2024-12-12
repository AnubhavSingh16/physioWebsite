import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft, faQuoteRight } from '@fortawesome/free-solid-svg-icons';

const testimonials = [
  {
    name: 'John Doe',
    role: 'CEO, ExampleCorp',
    feedback:
      'This is the best service I have ever used. Highly recommend it to everyone!',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Michael Brown',
    role: 'Product Designer, DesignStudio',
    feedback:
      'I am amazed by the quality of work delivered. I will definitely be back for more!',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    name: 'Jane Smith',
    role: 'Marketing Manager, BusinessCorp',
    feedback:
      'Absolutely loved the experience. The team was extremely professional and efficient!',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Emily Davis',
    role: 'CTO, TechStart',
    feedback:
      'A truly impressive service with exceptional results. Highly recommend to all our partners!',
    image: 'https://randomuser.me/api/portraits/women/36.jpg',
  },
];

const Testimonial = () => {
  return (
    <div className="py-8 px-4 sm:px-6 md:px-8 flex flex-col justify-center lg:py-18 md:py-12 sm:py-8 ">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-center text-black mb-8 py-4 bg-gradient-to-r from-gray-300 to-gray-100 rounded-md">
        What our clients have to say...
      </h2>
      <Swiper
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 1, spaceBetween: 30 },
          1024: { slidesPerView: 2, spaceBetween: 10 },
        }}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        modules={[ Autoplay]}
        className="w-full max-w-7xl mx-auto"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className="bg-gradient-to-r from-purple-500 to-blue-300 p-4 sm:p-6 rounded-2xl text-center mx-2 lg:mx-4 flex flex-col items-center">
              <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-5 md:p-6 relative">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  size="lg"
                  className="text-gray-400 absolute top-4 left-4"
                />
                <img
                  className="mx-auto mb-4 w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-gray-300 shadow-md"
                  src={testimonial.image}
                  alt={testimonial.name}
                />
                <p className="text-lg sm:text-base lg:text-lg md:text-lg text-gray-900 italic mb-4 px-2 sm:px-4">
                  {testimonial.feedback}
                </p>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
                  {testimonial.name}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-500">
                  {testimonial.role}
                </p>
                <FontAwesomeIcon
                  icon={faQuoteRight}
                  size="lg"
                  className="text-gray-400 absolute top-4 right-4"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonial;
