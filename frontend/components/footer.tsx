"use client"

import * as React from "react"
import Link from "next/link"
import { Github, Instagram, X, Linkedin, Mail, Phone } from "lucide-react"

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border border-slate-800 text-2xl pt-16 pb-8 border-t">
      {/* Main Footer */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-12">
        
        {/* Branding */}
        <div className="flex flex-col gap-3">
          <h2 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            EncoreEats
          </h2>
          <p className="text-gray-400 max-w-xs leading-relaxed text-base">
            Where the rhythm meets the plate. Connecting live music lovers with the best venues.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-bold text-white mb-2 uppercase tracking-widest text-xs opacity-50">Explore</h3>
          {/* Updated to match your actual route case sensitivity */}
          <Link href={"/Events" as any} className="hover:text-pink-500 transition-colors duration-300 text-gray-300 font-medium text-base">
            Live Events
          </Link>
          <Link href={"/Musicians" as any} className="hover:text-pink-500 transition-colors duration-300 text-gray-300 font-medium text-base">
            Artists
          </Link>
          <Link href={"/Venues" as any} className="hover:text-pink-500 transition-colors duration-300 text-gray-300 font-medium text-base">
            The Scene
          </Link>
        </div>

        {/* Contact & Social */}
        <div className="flex flex-col gap-3">
          <h3 className="font-bold text-white mb-2 uppercase tracking-widest text-xs opacity-50">Join the Party</h3>
          <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors cursor-pointer">
             <Mail size={18} className="text-purple-500" />
             <span className="text-sm">vip@encoreeats.com</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors cursor-pointer">
             <Phone size={18} className="text-purple-500" />
             <span className="text-sm">+1 (800) PARTY-ON</span>
          </div>

          {/* Social Icons with Glow Effects */}
          <div className="flex gap-4 mt-6">
            <Link href={"#" as any} aria-label="X" className="group">
              <div className="p-2 rounded-full bg-zinc-900 text-gray-400 group-hover:text-white group-hover:bg-purple-600 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-300">
                <X size={20} />
              </div>
            </Link>
            <Link href={"#" as any} aria-label="Instagram" className="group">
              <div className="p-2 rounded-full bg-zinc-900 text-gray-400 group-hover:text-white group-hover:bg-pink-600 group-hover:shadow-[0_0_15px_rgba(219,39,119,0.5)] transition-all duration-300">
                <Instagram size={20} />
              </div>
            </Link>
            <Link href={"#" as any} aria-label="LinkedIn" className="group">
              <div className="p-2 rounded-full bg-zinc-900 text-gray-400 group-hover:text-white group-hover:bg-blue-600 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all duration-300">
                <Linkedin size={20} />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Divider & Copyright */}
      <div className="mt-16 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
        <div className="flex gap-6 text-xs text-gray-500 uppercase tracking-widest">
            <Link href={"#" as any} className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href={"#" as any} className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
        <p className="text-gray-600 text-[10px] uppercase tracking-widest">
          &copy; {new Date().getFullYear()} EncoreEats. Designed for the night.
        </p>
      </div>
    </footer>
  )
}

export default Footer;