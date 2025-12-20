"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/assets/crsl1.JPG", 
    title: "Strengthening Our Stride",
    subtitle: "Empowering awardees to grow through collaboration, leadership, and shared responsibility.",
  },
  {
    id: 2,
    image: "/assets/crsl2.JPG", 
    title: "Unity in Diversity",
    subtitle: "Building a supportive and inclusive community across faculties and disciplines.",
  },
  {
    id: 3,
    image: "/assets/crsl3.JPG",
    title: "Collective Impact",
    subtitle: "Delivering sustainable contributions through strategic programs and community-oriented actions.",
  },
];

export default function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    pauseOnHover: false,
    customPaging: (i: number) => (
      <div className="w-3 h-3 bg-white/50 rounded-full mt-4 hover:bg-accent transition-colors"></div>
    ),
    appendDots: (dots: any) => (
      <div
        style={{
          bottom: "30px",
        }}
      >
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <Slider {...settings} className="h-full hero-slider">
        {slides.map((slide) => (
          <div key={slide.id} className="relative w-full h-screen focus:outline-none outline-none border-none">
            {/* Background Image with Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay: Primary color mix */}
              <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
              {/* Overlay: Gradient for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-start text-neutral">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 font-serif leading-tight max-w-4xl drop-shadow-lg"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-2xl mb-10 max-w-2xl font-light opacity-95 drop-shadow-md"
              >
                {slide.subtitle}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button className="px-8 py-3 bg-accent text-primary font-bold rounded-full hover:bg-[#c99a17] transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                  Get Involved <ChevronRight size={20} />
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-neutral text-neutral font-bold rounded-full hover:bg-neutral hover:text-primary transition-all transform hover:scale-105 shadow-lg">
                  Learn More
                </button>
              </motion.div>
            </div>
          </div>
        ))}
      </Slider>
      
      <style jsx global>{`
        .hero-slider .slick-dots li button:before {
          display: none;
        }
        .hero-slider .slick-dots li.slick-active div {
          background-color: #E1AD1B; /* Accent color */
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
