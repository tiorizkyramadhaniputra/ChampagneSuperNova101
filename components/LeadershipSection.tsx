"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const leaders = [
  {
    name: "Sarah Adinda",
    position: "President",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
  },
  {
    name: "James Chen",
    position: "Vice President",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Maria Rodriguez",
    position: "Head of Internal Affairs",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "David Kim",
    position: "Head of External Affairs",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1887&auto=format&fit=crop",
  },
];

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-24 bg-neutral">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">Our Leadership</h2>
          <p className="text-primary/60 max-w-2xl mx-auto">
            Meet the dedicated individuals guiding our union towards a brighter future.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content positioned at bottom */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm mb-2 opacity-90">"Dedicated to serving the students."</p>
                    <div className="h-1 w-12 bg-accent mb-2"></div>
                </div>
              </div>
              
              <div className="p-6 text-center bg-white relative z-10 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                 <h3 className="text-xl font-bold text-primary group-hover:text-white mb-1 transition-colors">{leader.name}</h3>
                 <p className="text-primary/70 group-hover:text-accent font-medium text-sm uppercase tracking-wider transition-colors">{leader.position}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
