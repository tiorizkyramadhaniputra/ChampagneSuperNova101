"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const elementPhilosophy = [
  {
    image: "/assets/Bunga.png", 
    title: "The Lotus Flower",
    description: "Inspired by the five 'songkok' in the UGM logo, the lotus petals represent integrity, collaboration, dedication, sustainability, and ethical leadership. It symbolizes purity, resilience, and the ability to thrive amidst limitations.",
  },
  {
    image: "/assets/obor.png", 
    title: "The Radiant Torch",
    description: "Symbolizes the pursuit of knowledge and 'Sowing the Hope.' It reflects the commitment of every awardee to provide data-driven solutions and scientific contributions to the community.",
  },
  {
    image: "/assets/U.png",
    title: "The 'U' Symbol",
    description: "Represents 'Union,' a symbol of collective strength and togetherness. It unifies all community members under the spirit of solidarity and cross-disciplinary collaboration.",
  },
  {
    image: "/assets/Manusia.png",
    title: "Connected Humanity",
    description: "Symbolizes family, unity, and the synergy between scholarship recipients. It represents the spirit of growing together and making a tangible impact on society.",
  },
];

const colorPhilosophy = [
  { color: "#004A73", name: "Navy Blue", meaning: "Represents stability, trust, and depth of knowledge. Closely aligned with UGM's institutional identity." },
  { color: "#E1AD1B", name: "Gold", meaning: "Signifies achievement, excellence, and prosperity. Inspired by the Purnomo Yusgiantoro Center (PYC)." },
  { color: "#F5EED6", name: "Cream", meaning: "Represents sincerity, humility, and the commitment to philanthropy. Inspired by Dato' Low Tuck Kwong." },
];

function FlipCard({ item }: { item: typeof elementPhilosophy[number] }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-[300px] w-full cursor-pointer"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full text-center"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* FRONT */}
        <div 
          className="absolute w-full h-full bg-white rounded-[2rem] shadow-md border border-[#004A73]/10 flex flex-col items-center justify-center p-8"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="w-24 h-24 bg-[#004A73] rounded-2xl flex items-center justify-center p-4 shadow-lg mb-6">
            <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
          </div>
          <h3 className="text-xl font-bold text-[#004A73]">{item.title}</h3>
          <div className="mt-4 flex items-center gap-2 text-[#E1AD1B] text-[10px] font-black uppercase tracking-widest">
            <span className="w-8 h-[1px] bg-[#E1AD1B]"></span>
            See Philosophy
            <span className="w-8 h-[1px] bg-[#E1AD1B]"></span>
          </div>
        </div>

        {/* BACK */}
        <div 
          className="absolute w-full h-full bg-[#004A73] rounded-[2rem] p-8 flex flex-col justify-center items-center border-2 border-[#E1AD1B]/30"
          style={{ 
            backfaceVisibility: "hidden", 
            transform: "rotateY(180deg)" 
          }}
        >
          <h3 className="text-lg font-bold text-[#E1AD1B] mb-4">{item.title}</h3>
          <p className="text-white/90 text-[14px] leading-relaxed text-justify italic font-light">
            "{item.description}"
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 bg-[#F5EED6]/50">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#004A73] mb-6"
          >
            About Us
          </motion.h2>
          <div className="w-20 h-1.5 bg-[#E1AD1B] mx-auto mb-10 rounded-full"></div>

          <div className="text-[#3E3E3E] max-w-4xl mx-auto leading-relaxed text-lg">
            <p className="mb-6">
              <span className="font-bold text-[#004A73]">
                The Dato’ Low Tuck Kwong – Purnomo Yusgiantoro Center (DLTK-PYC) Scholarship
              </span>{" "}
              is a national program awarded to selected students from universities across Indonesia.
            </p>
            <p>
              <span className="font-bold text-[#004A73]">
                The DLTK-PYC Student Union UGM
              </span>{" "}
              functions as a collaborative platform for awardees to develop their potential and strengthen their contribution to society.
            </p>
          </div>
        </div>

        {/* Flip Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {elementPhilosophy.map((item, index) => (
            <FlipCard key={index} item={item} />
          ))}
        </div>

        {/* Visual Philosophy */}
        <div className="bg-[#004A73] rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl border-b-8 border-[#E1AD1B]">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#E1AD1B]/20 rounded-full blur-[80px]"></div>

          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center">
            Visual Philosophy
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {colorPhilosophy.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center text-center"
              >
                <div 
                  className="w-20 h-20 rounded-2xl mb-6 shadow-xl border-4 border-white/10"
                  style={{ backgroundColor: item.color }}
                />
                <h4 className="text-[#E1AD1B] text-xl font-bold mb-3 uppercase tracking-tighter">
                  {item.name}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed px-2 font-light italic">
                  "{item.meaning}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
