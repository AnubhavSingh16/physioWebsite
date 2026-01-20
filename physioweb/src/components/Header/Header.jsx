import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import "./Header.css";
import HeaderBar from "../HeaderBar/HeaderBar";

export default function Header() {
  return (
    <>
      <HeaderBar />
      <div className="relative h-screen">
        <Swiper
          spaceBetween={30}
          effect={"fade"}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectFade, Autoplay]}
          className="absolute inset-0 z-0"
        >
          {/* Swiper slides */}
          {[
            "./service4.jpg",
            "./backg2.jpg",
            "./service2.jpg",
            "./service3.jpg",
          ].map((src, index) => (
            <SwiperSlide key={index}>
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Overlay with slight blur */}
        <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto p-5 h-full flex flex-col justify-center text-left text-white">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-4 sm:mb-6 md:mb-8">
              Personalized Physiotherapy <br /> for Lasting Results
            </h1>
          </div>

          <div className="space-x-2 sm:space-x-4">
            <button className="bg-black bg-opacity-45 border-2 border-purple-300 text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 font-light hover:bg-white hover:text-black transition shadow-sm shadow-white hover:shadow-white hover:shadow-sm">
              Let's get started
            </button>
            <Link to="/book-appointment">
              <button className="bg-black bg-opacity-45 border-2 border-purple-300 text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 font-light hover:bg-white hover:text-black transition shadow-sm shadow-white hover:shadow-white hover:shadow-sm">
                Arrange a Consultation
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
