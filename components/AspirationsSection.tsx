"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";

export default function AspirationsSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle submission
    alert("Thank you for your aspiration! We have received your message.");
    setFormData({ name: "", email: "", studentId: "", message: "" });
  };

  return (
    <section id="aspirations" className="py-24 bg-neutral relative">
       {/* Decorative Background */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-white/50 skew-x-12 translate-x-20 hidden lg:block pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">Aspirations & Feedback Channel</h2>
            <p className="text-primary/70 mb-8 leading-relaxed">
             This platform serves as an official channel for awardees to share ideas, concerns, and constructive feedback. Every submission contributes to the continuous improvement of our academic and community initiatives.
            </p>
            
            <div className="space-y-6">
                <div className="p-6 bg-white rounded-xl shadow-sm border-l-4 border-accent">
                    <h4 className="font-bold text-primary mb-2">Direct Channel</h4>
                    <p className="text-sm text-primary/70">All submissions are reviewed directly by the DLTK–PYC Student Union Evaluation Committee to ensure transparency and accountability.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border-l-4 border-support">
                    <h4 className="font-bold text-primary mb-2">Confidentiality</h4>
                    <p className="text-sm text-primary/70">All personal information is handled confidentially and used solely for internal evaluation purposes.</p>
                </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-primary mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg bg-neutral/30 border border-transparent focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-primary"
                    placeholder="Bedjo Anugerah Van Williem"
                  />
                </div>
                <div>
                  <label htmlFor="studentId" className="block text-sm font-bold text-primary mb-2">Student ID</label>
                  <input
                    type="text"
                    id="studentId"
                    required
                    value={formData.studentId}
                    onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg bg-neutral/30 border border-transparent focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-primary"
                    placeholder="12345678"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-bold text-primary mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-neutral/30 border border-transparent focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-primary"
                  placeholder="bedjo@ugm.ac.id"
                />
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-bold text-primary mb-2">Your Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-neutral/30 border border-transparent focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-primary resize-none"
                  placeholder="Share your thoughts..."
                ></textarea>
              </div>

              <button
  type="submit"
  className="w-full md:w-auto px-8 py-4 bg-primary text-white font-bold rounded-lg
    hover:bg-primary/90 transition-all flex items-center justify-center gap-2
    shadow-lg hover:shadow-xl transform hover:-translate-y-1"
>
  Send Message <Send size={20} />
</button>

<p className="mt-3 text-sm text-primary/60 max-w-md">
  All submissions are reviewed by the <span className="font-semibold text-primary">DLTK–PYC Student Union Evaluation Committee</span>.
</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
