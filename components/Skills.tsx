"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Next.js", level: 90 },
  { name: "React", level: 85 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Java", level: 90 },
  { name: "Python", level: 75 },
  { name: "MySQL", level: 80 },
  { name: "Supabase", level: 75 },
  { name: "Git & GitHub", level: 85 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6 bg-[#020617]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            Skills
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Technical Skills
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
            >

              <div className="flex justify-between mb-3">
                <span className="font-semibold text-lg">
                  {skill.name}
                </span>

                <span className="text-blue-400">
                  {skill.level}%
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-800 overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
                />

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}