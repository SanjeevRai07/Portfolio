"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";

import { useRef, useState } from "react";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
const [loading, setLoading] = useState(false);
const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_h5lji0a",
        "template_fh778do",
        form.current,
        "xSZVQzyhySncee_Yf"
      )
      .then(() => {
        alert("Message Sent Successfully ✅");
        form.current?.reset();
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message ❌");
        setLoading(false);
      });
  };
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-gradient-to-b from-[#020617] to-[#081225]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-blue-400 font-semibold">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Get In Touch
          </h2>

          <p className="text-slate-400 mt-4">
            Feel free to contact me for internships, projects or collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="flex items-center gap-5">
              <Mail className="text-blue-400" size={28} />
              <div>
                <h3 className="font-semibold text-xl">Email</h3>
                <p className="text-slate-400">
                  sr1415014@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <Phone className="text-blue-400" size={28} />
              <div>
                <h3 className="font-semibold text-xl">Phone</h3>
                <p className="text-slate-400">
                  +91 6207116890
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MapPin className="text-blue-400" size={28} />
              <div>
                <h3 className="font-semibold text-xl">Location</h3>
                <p className="text-slate-400">
                  Jamshedpur, India
                </p>
              </div>
            </div>

            <div className="flex gap-6 pt-4">
              <a
  href="https://github.com/SanjeevRai07"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGithub className="cursor-pointer hover:text-blue-400 transition text-2xl" />
</a>
              <a
  href="https://www.linkedin.com/in/sanjeev-rai-07"
  target="_blank"
  rel="noopener noreferrer"
>
  <a
  href="https://www.linkedin.com/in/sanjeevrai07"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaLinkedin className="cursor-pointer hover:text-blue-400 transition text-2xl" />
  <a href="mailto:sr1415015@gmail.com">
  <Mail className="cursor-pointer hover:text-blue-400 text-2xl" />
</a>
</a>
</a>
            </div>

          </motion.div>

          {/* Right */}

          <motion.form
  ref={form}
  onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-700 rounded-3xl p-8 space-y-6"
          >

            <input
              type="text"
               name="name"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
            />

            <input
              type="email"
                name="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
            />

            <input
              type="text"
              name="title"
              placeholder="Subject"
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
            />

            <textarea
            name="message"
              rows={5}
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
            />

         <button
  type="submit"
  disabled={loading}
  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
>
  {loading ? "Sending..." : "Send Message"}
</button>
          </motion.form>

        </div>

      </div>
    </section>
  );
}