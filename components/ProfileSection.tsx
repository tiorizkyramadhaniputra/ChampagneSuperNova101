"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProfileSection() {
  return (
    <section id="profile" className="py-24 bg-neutral">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/DTK1.JPG"
                alt="Inspiring Figure"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-8 -left-8 w-full h-full border-2 border-accent rounded-2xl hidden md:block"></div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h4 className="text-accent font-bold uppercase tracking-widest mb-3 text-sm">Inspiring Leadership</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Dato’ Dr. Low Tuck Kwong</h2>
            <h3 className="text-xl text-primary/80 mb-6 font-medium">President Director</h3>
            <blockquote className="border-l-4 border-accent pl-4 mb-6 italic text-primary/80">
              "I don't need to speak much, let my actions speak for you"
            </blockquote>
            <p className="text-primary/70 leading-relaxed mb-8 text-lg">
              Dato' Dr. Low Tuck Kwong, a man known for his humility, prefers to let his achievements speak for themselves. Despite being one pf indonesia's weathiest individuals, he shuns the spotlight, prioritizing impactful contributions in business environmental advocacy, and eduication over public recognition
            </p>
            <button className="text-primary font-bold border-b-2 border-accent hover:text-accent hover:border-primary transition-all pb-1 text-lg">
              Read Full Biography
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
