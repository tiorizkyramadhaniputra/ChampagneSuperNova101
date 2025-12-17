"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Active Awardees", value: "200+" },
  { label: "Alumni Awardees", value: "1000+" },
  { label: "Ongoing Programs", value: "45" },
];

export default function StatisticsSection() {
  return (
    <section id="statistics" className="py-20 bg-primary text-neutral">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="p-4"
            >
              <h3 className="text-5xl md:text-6xl font-bold text-accent mb-2 font-serif">{stat.value}</h3>
              <p className="text-lg font-light tracking-wider uppercase opacity-80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
