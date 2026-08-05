"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Rocket } from "lucide-react";

const cards = [
  {
    title: "Projects",
    value: "2+",
    icon: <Rocket className="w-8 h-8 text-blue-400" />,
  },
  {
    title: "Technologies",
    value: "10+",
    icon: <Code2 className="w-8 h-8 text-cyan-400" />,
  },
  {
    title: "Learning",
    value: "AI & Full Stack",
    icon: <Brain className="w-8 h-8 text-purple-400" />,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-gradient-to-b from-[#020617] to-[#081225]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold tracking-widest uppercase">
            About Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Know More About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Card */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-3xl p-10"
          >
            <div className="flex items-center gap-4 mb-8">

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                <GraduationCap className="text-blue-400 w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  Sanjeev Kumar Rai
                </h3>

                <p className="text-slate-400">
                  Computer Science Engineering Student
                </p>
              </div>

            </div>

            <p className="text-slate-300 leading-8 text-lg">
              I am a passionate Computer Science Engineering student with a
              strong interest in Full Stack Development, Artificial Intelligence,
              and modern web technologies.
            </p>

            <p className="text-slate-400 leading-8 mt-6">
              I enjoy building responsive web applications using Next.js,
              Java, Python, Tailwind CSS, and Supabase while continuously
              improving my problem-solving and software development skills.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-blue-400 font-semibold">
                  📍 Location
                </p>

                <p className="text-slate-300 mt-2">
                  Jamshedpur, India
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-blue-400 font-semibold">
                  🎓 Degree
                </p>

                <p className="text-slate-300 mt-2">
                  B.Tech CSE
                </p>
              </div>

            </div>

          </motion.div>

          {/* Right Cards */}

          <div className="grid gap-6">

            {cards.map((card, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .2 }}
                whileHover={{
                  scale: 1.05,
                }}
                className="bg-slate-900 border border-slate-700 rounded-2xl p-8 flex items-center justify-between hover:border-blue-500 transition-all duration-300"
              >

                <div>

                  <h3 className="text-3xl font-bold">
                    {card.value}
                  </h3>

                  <p className="text-slate-400 mt-2">
                    {card.title}
                  </p>

                </div>

                {card.icon}

              </motion.div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}