"use client";

import { Instagram, Linkedin, MessageCircle, Mail, Phone, MapPin, InstagramIcon } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-neutral">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Organization Logo & Name */}
   <div className="flex flex-col items-start">
  <div className="flex items-center gap-3 mb-6">
    {/* Lingkaran SU diganti dengan Logo */}
   <div className="w-14 h-14 bg-white/10 rounded-md flex items-center justify-center p-1">
      <img 
        src="/assets/Logo1.jpg" 
        alt="Logo DLTK-PYC" 
        className="w-full h-full object-contain" 
      />
    </div>
    <div>
      <h3 className="text-xl font-bold font-serif leading-tight">DLTK-PYC Student Union</h3>
      <p className="text-sm opacity-80">Gadjah Mada University</p>
    </div>
  </div>
  <p className="text-sm opacity-70 leading-relaxed max-w-xs">
    Dedicated to empowering DLTK-PYC scholars at UGM through collaboration, leadership development, and cross-disciplinary engagement for positive societal impact.
  </p>
</div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-accent/30 pb-2 inline-block">Contact Us</h4>
             <ul className="space-y-4 opacity-80">
                <li className="flex items-center gap-3">
                    <Mail size={18} className="text-accent" />
                    <a href="dltkpyc.ugm@gmail.com" className="text-sm hover:text-accent transition-colors">dltkpyc.ugm@gmail.com</a>
                </li>
                <li className="flex items-center gap-3">
                    <MessageCircle size={18} className="text-accent" />
                    <a href="https://wa.me/6285710340059" className="text-sm hover:text-accent transition-colors">+62 857-1034-0059 (WhatsApp)</a>
                </li>
                <li className="flex items-center gap-3">
                    <InstagramIcon size={18} className="text-accent" />
                    <a href="hhttps://www.instagram.com/dltkpyc.ugm?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="text-sm hover:text-accent transition-colors">dltkpyc.ugm</a>
                </li>
             </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-60">
            © {new Date().getFullYear()} DLTK-PYC Student Union. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="https://www.instagram.com/dltkpyc.ugm?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==#" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">
                <Instagram size={40} />
            </Link>
            <Link href="https://www.linkedin.com/company/dltk-pyc-student-union-ugm/#" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">
                <Linkedin size={40} />
            </Link>
            <Link href="#" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">
                <MessageCircle size={40} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
