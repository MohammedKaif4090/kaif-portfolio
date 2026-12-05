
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
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-56 w-56 rounded-full bg-purple-600/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-purple-400 sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white min-[420px]:text-4xl sm:text-5xl md:text-6xl">
            Let's Work
            <br className="sm:hidden" />
            {" "}
            <span className="text-purple-500">
              Together.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
            Have a project idea, a design opportunity or just want
            to connect? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 sm:gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-12">

          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            <h3 className="mb-6 text-xl font-semibold text-white sm:mb-8 sm:text-2xl">
              Let's start a conversation.
            </h3>

            {/* Contact details */}
            <div className="space-y-4 sm:space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.title}
                    className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:gap-5 sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 sm:h-12 sm:w-12">
                      <Icon className="text-purple-400" size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 sm:text-sm">
                        {detail.title}
                      </p>

                      <p className="mt-1 break-all text-sm text-white sm:text-base">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social links */}
            <div className="mt-8 sm:mt-12">
              <p className="mb-4 text-sm text-gray-400 sm:mb-5 sm:text-base">
                Find me on social media
              </p>

              <div className="flex gap-3 sm:gap-4">
                <a
                  href="https://github.com/MohammedKaif4090"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all hover:border-purple-500/50 hover:text-purple-400 sm:h-12 sm:w-12"
                >
                  <Github size={21} />
                </a>

                <a
                  href="https://linkedin.com/in/mohd-kaif-guchiya-57383a325"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all hover:border-purple-500/50 hover:text-purple-400 sm:h-12 sm:w-12"
                >
                  <Linkedin size={21} />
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
            className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-7 md:p-9"
          >
            <h3 className="mb-6 text-xl font-semibold text-white sm:mb-8 sm:text-2xl">
              Send Me a Message
            </h3>

            <div className="space-y-5 sm:space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm text-gray-400"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-purple-500 sm:p-4 sm:text-base"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm text-gray-400"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-purple-500 sm:p-4 sm:text-base"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm text-gray-400"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-purple-500 sm:p-4 sm:text-base"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-purple-600 p-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-[0_0_25px_rgba(147,51,234,0.35)] sm:p-4 sm:text-base"
              >
                Send Message
                <Send size={18} />
              </button>

            </div>
          </motion.form>
        </div>

        {/* Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:mt-20 sm:pt-8 md:flex-row">
          <p className="text-center text-xs text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} Kaif Guchiya. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-purple-400"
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
