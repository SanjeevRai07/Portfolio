"use client";

"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-bg min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          <p className="text-blue-400 text-lg mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">

            <span className="gradient-text">
              SANJEEV
            </span>

            <br />

            KUMAR RAI

          </h1>

          <div className="mt-6 text-2xl font-semibold text-slate-300">

            <TypeAnimation
              sequence={[
                "Computer Science Engineer",
                1500,
                "Full Stack Developer",
                1500,
                "AI Enthusiast",
                1500,
                "Java Developer",
                1500,
              ]}
              speed={40}
              repeat={Infinity}
            />

          </div>

          <p className="mt-8 text-slate-400 text-lg leading-8 max-w-xl">

            Passionate Computer Science Engineering student
            focused on building modern web applications,
            AI-powered solutions and scalable software.

          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <a
  href="/resume.pdf"
  download
  className="px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
>
  Download Resume
</a>

            <a
              href="#projects"
              className="px-7 py-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition"
            >
              View Projects
            </a>

          </div>

          <div className="flex gap-5 mt-10">

       <div className="flex gap-5 mt-10">

  <a
    href="https://github.com/SanjeevRai07"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub className="text-2xl cursor-pointer hover:text-blue-400 transition" />
  </a>

  <a
    href="https://www.linkedin.com/in/sanjeevrai07"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin className="text-2xl cursor-pointer hover:text-blue-400 transition" />
  </a>

  <a href="mailto:sr1415015@gmail.com">
    <Mail className="text-2xl cursor-pointer hover:text-blue-400 transition" />
  </a>

</div>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .8 }}
          className="flex justify-center"
        >

          <div className="relative">

  <div className="absolute inset-0 blur-3xl bg-blue-500/30 rounded-full"></div>

  <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 p-1">

    <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">

      <Image
        src="/profile.jpeg"
        alt="Sanjeev Kumar Rai"
        width={500}
        height={500}
        priority
        className="w-full h-full object-cover hover:scale-110 transition-all duration-500"
      />

    </div>

  </div>

</div>

        </motion.div>

      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10"
      >
        <ArrowDown />
      </motion.div>

    </section>
  );
}