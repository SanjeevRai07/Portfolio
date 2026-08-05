"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    year: "2023 - 2027",
    title: "Bachelor of Technology (CSE)",
    institute: "Arka Jain University, Jharkhand",
    description:
      "Currently pursuing B.Tech in Computer Science & Engineering with focus on Software Development, AI and Web Technologies.",
  },
  {
    year: "2023",
    title: "Class 12",
    institute: "L.B.T College, Buxar",
    description: "Completed Higher Secondary Education.",
  },
  {
    year: "2021",
    title: "Class 10",
    institute: "Cambridge Senior Secondary School, Buxar",
    description: "Completed Secondary Education.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-28 px-6 bg-[#020617]"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">

          <p className="uppercase tracking-widest text-blue-400 font-semibold">
            Education
          </p>

          <h2 className="text-5xl font-bold mt-3">
            My Academic Journey
          </h2>

        </div>

        <div className="relative border-l-2 border-blue-500 ml-6">

          {education.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="mb-14 ml-8"
            >

              <div className="absolute -left-5 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">

                <GraduationCap size={18} />

              </div>

              <span className="text-blue-400 font-semibold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-2">
                {item.institute}
              </p>

              <p className="text-slate-500 mt-4 leading-7">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}