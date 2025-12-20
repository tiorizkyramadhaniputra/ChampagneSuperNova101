"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "🔅 BLIND CONNECTOR 🔅",
    description:
      "Blind Connector is a networking program organized by the Human Resources and Organizational Development Division (PSDM-O) of the DLTK–PYC Student Union UGM. The program brings together awardees from different academic years, faculties, and study programs through interactive activities that encourage experience sharing, connection building, and cross-disciplinary collaboration, while fostering a supportive and inclusive awardee community.",
    image: "/assets/program1.JPG",
  },
  {
    title: "🌱 ECO VOLUNTEER DAY 2025 🌱",
    description:
      "As part of the Eco Volunteer Day program (DLTK PYC Student Union x Eco Enzyme Kabupaten Sleman), participants were involved in an environmental partnership initiative aimed at strengthening sustainability awareness among awardees through a structured workshop.",
    image: "/assets/program2.JPG",
  },
  {
    title: "Academic Excellence",
    description:
      "Workshops and seminars to boost academic performance.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">
              Our Programs
            </h2>
            <p className="text-primary/60">
              DLTK–PYC Student Union UGM develops programs that support personal growth, collaborative networks, and sustainable impact in alignment with the spirit of “Firming Our Stride, Cultivating Hope.”
            </p>
          </div>

          <button className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
            View All Programs <ArrowRight size={20} />
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="
                group cursor-pointer h-full
                rounded-2xl bg-white
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.15)]
              "
            >
              <div className="flex flex-col h-full p-2">
                {/* Image */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-6
                  shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)]">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {program.title}
                </h3>

                <p className="text-primary/70 leading-relaxed mb-6 line-clamp-4">
                  {program.description}
                </p>

                {/* Learn More */}
                <span className="
                  mt-auto w-fit
                  text-sm font-bold text-primary
                  border-b border-primary/20 pb-1
                  group-hover:border-accent
                  group-hover:text-accent
                  transition-all
                ">
                  Learn More
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-12 text-center md:hidden">
          <button className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors mx-auto">
            View All Programs <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
