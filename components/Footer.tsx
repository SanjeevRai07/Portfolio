"use client";

import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800 py-10 px-6">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left */}

        <div>
          <h2 className="text-3xl font-bold gradient-text">
            Sanjeev Kumar Rai
          </h2>

          <p className="text-slate-400 mt-2 max-w-md">
            Passionate Computer Science Engineering student building
            modern web applications, AI solutions and scalable software.
          </p>
        </div>

        {/* Social Icons */}

        <div className="flex gap-5 text-2xl">

          <a
            href="https://github.com/SanjeevRai07"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/sanjeevrai07"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:sr1415014@gmail.com"
            className="hover:text-blue-400 transition"
          >
            <Mail />
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

        </div>

      </div>

      <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">

        <p className="flex justify-center items-center gap-2">

          © {new Date().getFullYear()} Sanjeev Kumar Rai

          <Heart
            size={16}
            className="text-red-500 fill-red-500"
          />

          All Rights Reserved.

        </p>

      </div>

    </footer>
  );
}