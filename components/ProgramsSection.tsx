"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Blind Connector",
    description: "Connecting freshmen with seniors for guidance and support.",
    image: "/assets/program1.JPG",
  },
  {
    title: "Eco Volunteer Day",
    description: "Volunteering initiatives to give back to the local society.",
    image: "/assets/program2.JPG",
  },
  {
    title: "Academic Excellence",
    description: "Workshops and seminars to boost academic performance.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">Our Programs</h2>
            <p className="text-primary/60">
              We design initiatives that foster growth, connection, and real-world impact.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
            View All Programs <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden mb-6 shadow-md">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-300"></div>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {program.title}
              </h3>
              <p className="text-primary/70 leading-relaxed mb-4">
                {program.description}
              </p>
              <span className="text-sm font-bold text-primary border-b border-primary/20 pb-1 group-hover:border-accent group-hover:text-accent transition-all">
                Learn More
              </span>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
             <button className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors mx-auto">
            View All Programs <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
