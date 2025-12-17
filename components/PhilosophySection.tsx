"use client";

import { motion } from "framer-motion";

/**
 * Data for Logo Symbols
 * Ensure these files exist in public/assets/
 */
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
  { color: "#F4EED6", name: "Cream", meaning: "Represents sincerity, humility, and the commitment to philanthropy. Inspired by Dato' Low Tuck Kwong." },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 bg-[#F4EED6]/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-3 mb-6">About Us</h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
          <div className="text-primary/80 max-w-4xl mx-auto leading-relaxed text-lg">
            <p className="mb-6">
              <b>The Dato’ Low Tuck Kwong – Purnomo Yusgiantoro Center (DLTK-PYC) Scholarship</b> <p>is a national program awarded to selected students from universities across Indonesia. At Universitas Gadjah Mada (UGM), the scholarship supports various categories, including academic excellence, non-academic and activist achievements, final project assistance, and PBUB-related non-academic accomplishments.</p>
            </p>
            <p> <b>The DLTK-PYC Student Union UGM </b> functions as a collaborative platform for awardees to develop their potential, foster cross-disciplinary engagement, and strengthen the contribution of awardees to the academic community and society.</p>
          </div>
        </div>

        {/* Logo Elements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {elementPhilosophy.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex gap-6 p-8 bg-white rounded-2xl shadow-sm border border-primary/5 items-start hover:shadow-md transition-shadow"
            >
              {/* Logo Box changed to Navy Blue (#004A73) */}
              <div className="flex-shrink-0 w-24 h-24 bg-[#004A73] rounded-xl flex items-center justify-center p-3 shadow-lg">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-primary/70 text-base leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Palette Section */}
        <div className="bg-primary rounded-[2.5rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center">Visual Philosophy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {colorPhilosophy.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -8 }}
                className="text-center"
              >
                <div 
                  className="w-24 h-24 mx-auto rounded-3xl mb-8 shadow-2xl border-4 border-white/20"
                  style={{ backgroundColor: item.color }}
                ></div>
                <h4 className="text-accent text-xl font-bold mb-3 tracking-wide">{item.name}</h4>
                <p className="text-white/80 text-sm leading-relaxed px-4 italic">"{item.meaning}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}