import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './services.css'; // Import your custom CSS for styling

function Services() {
  const services = [
    {
      image: './service4.jpg',
      title: 'Physiotherapy',
      description:
        'Physiotherapy can be an important part of the treatment and management of chronic pain. It can help to reduce pain, improve function and range of motion.',
    },
    {
      image: './service1.jpg',
      title: 'Chiropractic Therapy',
      description:
        'Chiropractic therapy focuses on the diagnosis and treatment of mechanical disorders of the musculoskeletal system.',
    },
    {
      image: './service2.jpg',
      title: 'Osteopathy Services',
      description:
        'Osteopathy treats and prevents health problems by movement, stretching, and manipulation of the musculoskeletal system.',
    },
    {
      image: './service4.jpg',
      title: 'Physiotherapy',
      description:
        'Physiotherapy can be an important part of the treatment and management of chronic pain. It can help to reduce pain, improve function and range of motion.',
    },
    {
      image: './service1.jpg',
      title: 'Chiropractic Therapy',
      description:
        'Chiropractic therapy focuses on the diagnosis and treatment of mechanical disorders of the musculoskeletal system.',
    },
  ];

  return (
    <div className="services-wrapper mt-8 mb-10 py-4">
      <h1 className="text-4xl md:text-5xl text-center font-light mb-6 py-2">
        Our Services
      </h1>

      {/* Container for Swiper and Navigation */}
      <div className=" swiper-container relative flex items-center justify-between max-w-md md:max-w-5xl lg:max-w-7xl mx-auto ">
        {/* Left/Prev button (hidden on small screens) */}
        <div className="swiper-button-prev custom-prev hidden md:flex"></div>

        {/* Swiper for Services Cards */}
        <Swiper
          breakpoints={{
            640: { slidesPerView: 1 }, 
            768: { slidesPerView: 2 }, 
            1024: { slidesPerView: 3 }, 
          }}
          spaceBetween={20} 
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={{ nextEl: '.custom-next', prevEl: '.custom-prev' }} 
          modules={[Autoplay, Pagination, Navigation]}
          className="w-full"
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="mt-4 mb-4 service-slide flex flex-col items-center text-center w-full h-full p-4 box-border hover:bg-blue-100 transition-all duration-300">
                <img
                  className="h-56 w-full md:h-64 object-cover rounded-lg border-blue-500 border-2 shadow-lg"
                  src={service.image}
                  alt={service.title}
                />
                <div className="mt-5 flex-grow">
                  <h2 className="text-lg md:text-xl font-semibold">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-gray-600 text-sm md:text-base h-20 md:h-32">
                    {service.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Right/Next button (hidden on small screens) */}
        <div className="swiper-button-next custom-next hidden md:flex"></div>
      </div>
    </div>
  );
}

export default Services;
