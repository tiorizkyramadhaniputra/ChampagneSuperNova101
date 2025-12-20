"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const divisions = [
  {
    title: "Interest & Talent Development",
    logo: "/assets/01Interest.png",
    coordinator: "Achmaludin Taufan Azmi (Forestry)",
    desc: "This division focuses on nurturing awardees’ interests and talents beyond academics. It facilitates creative, cultural, sports, and self-development initiatives while providing inclusive spaces for collaboration and personal growth among members.",
  },
  {
    title: "Partnership & Alumni Relations",
    logo: "/assets/01Partnership.png",
    coordinator: "Trisnanda Fredinabila Ramadhani (Alumni – Animal Science)",
    desc: "Responsible for building strategic partnerships and strengthening alumni engagement. This division connects awardees with alumni networks, professional institutions, and external partners to support career development and long-term collaboration.",
  },
  {
    title: "Media & Publications",
    logo: "/assets/01Medpub.png",
    coordinator: "M. Faiz Zaydan Anwar (Animal Science & Industry)",
    desc: "Manages the union’s communication, documentation, and digital presence. This division ensures accurate information dissemination and amplifies the visibility of Student Union initiatives through various media platforms.",
  },
  {
    title: "HR & Org Development",
    logo: "/assets/01HRODevelopment.png",
    coordinator: "Siti Haja Karimah (Engineering Physics)",
    desc: "Focuses on strengthening internal organizational capacity and leadership development. This division oversees human resource management, organizational evaluation, and capacity-building programs.",
  },
  {
    title: "Research & Entrepreneurship",
    logo: "/assets/01ResearchInovEnterpreneurship.png",
    coordinator: "Keysha Nurnida Fadillah (Digital Business)",
    desc: "Encourages academic research, innovation, and entrepreneurial initiatives among awardees. The division supports interdisciplinary collaboration and research-based projects contributing to societal impact.",
  },
  {
    title: "Social & Community Service",
    logo: "/assets/01Socialcomu.png",
    coordinator: "Ariq Nur Ardiansyah (Civil & Environmental Engineering)",
    desc: "Leads social responsibility and community engagement initiatives. This division implements service-oriented programs aimed at addressing community needs and fostering social awareness.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function DivisionsSection() {
  return (
    <section id="divisions" className="py-24 bg-[#F8F4E1]"> {/* Warna Background asli */}
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#004A73] mb-4"
          >
            Our Divisions
          </motion.h2>
          <p className="text-[#004A73]/70 max-w-2xl mx-auto text-lg leading-relaxed">
            DLTK–PYC Student Union UGM divisions united to empower collaboration and sustainable impact, firming our stride and cultivating hope.
          </p>
        </div>

        {/* Grid Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {divisions.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className="group bg-white rounded-[2.5rem] p-10 
                         shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] 
                         transition-all duration-500 flex flex-col items-center"
            >
              {/* Image Container - Dibuat Jauh Lebih Besar & Highlighted */}
              <div className="relative w-full aspect-[16/9] mb-8 overflow-hidden rounded-2xl">
                <Image
                  src={item.logo}
                  alt={item.title}
                  fill
                  className="object-contain transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
                />
              </div>

              {/* Title & Coordinator */}
              <div className="w-full text-left mb-6 border-l-4 border-amber-500 pl-4">
                <h3 className="text-xl font-bold text-slate-800 leading-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-slate-500 italic">
                  <span className="text-amber-600 not-italic font-bold tracking-wide uppercase text-[10px] block mb-1">Coordinator:</span>
                  {item.coordinator}
                </p>
              </div>

              {/* Description - Justify & Rapi */}
              <p className="text-slate-600 leading-relaxed text-[15px] text-justify hyphens-auto w-full italic font-light">
                "{item.desc}"
              </p>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}