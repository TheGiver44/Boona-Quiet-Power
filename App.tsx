/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

// Three-word teaser options:
// 1. Precision Over Hype
// 2. Signal. Speed. Sovereignty.
// 3. Discipline Moves Markets
// 4. Quiet Power Returns
// 5. Built For Conviction
// Selected for UI: Quiet Power Returns

export default function App() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070b] px-6 text-[#f5f7fb]">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Base Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_18%,rgba(175,192,224,0.15),transparent_58%),radial-gradient(70%_60%_at_88%_82%,rgba(88,116,158,0.1),transparent_62%)]" />
        
        {/* Animated Glowing Blobs */}
        <motion.div
          animate={{ 
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            opacity: [0.2, 0.35, 0.2],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[20%] h-[40rem] w-[40rem] rounded-full bg-[#8da7d2]/10 blur-[120px]"
        />
        <motion.div
          animate={{ 
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
            opacity: [0.15, 0.25, 0.15],
            scale: [1, 1.2, 0.8, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-[5%] bottom-[10%] h-[35rem] w-[35rem] rounded-full bg-[#58749e]/10 blur-[100px]"
        />
        <motion.div
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-[45rem] w-[45rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a8c0e0]/5 blur-[140px]"
        />

        {/* Floating Particles/Dust */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.3 + 0.1,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: ["-10%", "110%"],
              x: [
                (Math.random() * 100) + "%", 
                (Math.random() * 100 + (Math.random() > 0.5 ? 5 : -5)) + "%"
              ]
            }}
            transition={{ 
              duration: Math.random() * 20 + 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * -20
            }}
            className="absolute h-1 w-1 rounded-full bg-white/20 blur-[1px]"
          />
        ))}

        {/* Dot Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.7)_1px,transparent_0)] [background-size:40px_40px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
          className="flex items-center justify-center"
        >
          {/* Fallback to Lucide icon if logo-chad.png is missing */}
          <div className="relative">
            <Shield className="h-28 w-28 text-[#8da7d2] sm:h-36 sm:w-36 md:h-44 md:w-44 opacity-80" />
            <div className="absolute inset-0 flex items-center justify-center">
               <span className="text-2xl font-bold tracking-widest text-white/20">B</span>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          className="mt-8 text-center text-[clamp(2rem,7.5vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-[#eef2fa]"
          style={{ fontFamily: '"Inter", "SF Pro Display", "Helvetica Neue", Arial, sans-serif' }}
        >
          Quiet Power Returns
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-6 text-sm tracking-[0.2em] uppercase font-medium text-[#8da7d2]"
        >
          Precision Over Hype
        </motion.p>
      </motion.div>
      
      {/* Footer Info */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center opacity-20 text-[10px] tracking-[0.3em] uppercase">
        © 2026 Boona. All rights reserved.
      </div>
    </main>
  );
}
