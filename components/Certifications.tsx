"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import Image from "next/image";

const certificates = [
  {
    title: "Machine Learning",
    organization: "NPTEL",
    duration: "Jan 2025 - Apr 2025",
    score: "69%",
    image: "/certificates/Nptelll.png",
    
  },
];

export default function Certifications() {
  return (
    <section
      id="certificates"
      className="py-28 px-6 bg-gradient-to-b from-[#081225] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="uppercase tracking-widest text-blue-400 font-semibold">
            Certifications
          </p>

          <h2 className="text-5xl font-bold mt-4">
            My Certifications
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((certificate, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{
                scale: 1.03,
              }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-blue-500 transition"
            >

             <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6">
  <Image
    src={certificate.image}
    alt={certificate.title}
    fill
    className="object-cover hover:scale-105 transition duration-500"
  />
</div>

<div className="flex justify-between items-center mt-4">
  <h3 className="text-2xl font-bold">
    {certificate.title}
  </h3>

  <span className="text-green-400 font-semibold">
    {certificate.score}
  </span>
</div>

             <h3 className="text-2xl font-bold mt-6">
  {certificate.title}
</h3>

              <p className="text-blue-400 mt-2">
                {certificate.organization}
              </p>

              <p className="text-slate-500 mt-2">
                {certificate.duration}
              </p>

              <p className="text-slate-400 mt-5 leading-7">
                Successfully completed the NPTEL Machine Learning course covering supervised learning, regression, classification and neural networks.
              </p>

              <a
               href={certificate.image}
                target="_blank"
                className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-blue-300"
              >
                View Certificate
                <ExternalLink size={18} />
              </a>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}