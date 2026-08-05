"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "FasalTrack",
    description:
      "AI-powered crop disease detection system that helps farmers identify diseases using image analysis.",

    image: "/projects/fasaltrack.png",

    tech: ["Next.js", "Supabase", "Python", "AI"],

    github: "https://github.com/SanjeevRai07",

    live: "https://fasaltrack.netlify.app",
  },

  {
    title: "Restaurant Management",

    description:
      "Desktop application for managing restaurant orders, menu, billing and customer operations.",

    image: "/projects/restaurant.png",

    tech: ["Java", "MySQL", "NetBeans"],

    github: "https://github.com/SanjeevRai07",

    live: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-gradient-to-b from-[#020617] to-[#081225]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-5">
            Some projects I've worked on recently.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              transition={{ duration: .4 }}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 hover:border-blue-500"
            >

              <div className="relative h-60">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="text-slate-400 mt-4 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}