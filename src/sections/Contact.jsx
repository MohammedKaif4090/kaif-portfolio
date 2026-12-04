
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  ArrowUpRight,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:guchiyakaif@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "guchiyakaif@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "India",
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#080808] px-6 md:px-16 py-28 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Let's Work <span className="text-purple-500">Together.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mt-6 text-lg leading-8">
            Have a project idea, a design opportunity or just want
            to connect? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">

          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-8">
              Let's start a conversation.
            </h3>

            <div className="space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.title}
                    className="flex items-center gap-5 p-5 rounded-2xl border border-white/10 bg-white/[0.03]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <Icon className="text-purple-400" size={24} />
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm">
                        {detail.title}
                      </p>

                      <p className="text-white mt-1">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social links */}
            <div className="mt-12">
              <p className="text-gray-400 mb-5">
                Find me on social media
              </p>

              <div className="flex gap-4">
                <a
                  href="https://github.com/MohammedKaif4090"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500/50 transition-all"
                >
                  <Github size={22} />
                </a>

                <a
                  href="https://linkedin.com/in/mohd-kaif-guchiya-57383a325"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500/50 transition-all"
                >
                  <Linkedin size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right side form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-7 md:p-9 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
          >
            <h3 className="text-2xl font-semibold text-white mb-8">
              Send Me a Message
            </h3>

            <div className="space-y-6">

              <div>
                <label className="block text-gray-400 text-sm mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 p-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-300 hover:shadow-[0_0_25px_rgba(147,51,234,0.35)]"
              >
                Send Message
                <Send size={18} />
              </button>

            </div>
          </motion.form>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kaif Guchiya. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
          >
            Back to top
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
