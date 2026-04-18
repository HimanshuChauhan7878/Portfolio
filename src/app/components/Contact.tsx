import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "himanshu34484@gmail.com",
    href: "mailto:himanshu34484@gmail.com",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-7878908193",
    href: "tel:+917878908193",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Himanshu Chauhan",
    href: "https://linkedin.com/in/himanshu-chauhan",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "HimanshuChauhan7878",
    href: "https://github.com/HimanshuChauhan7878",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export function Contact() {
  return (
    <section className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[160px] opacity-20"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-6xl mb-4"
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 800,
              color: "white",
            }}
          >
            Let's <span className="text-cyan-400">Connect</span>
          </h2>
          <p
            className="text-gray-400 text-lg"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Open to collaboration and new opportunities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative block"
            >
              {/* Glow effect */}
              <div
                className={`absolute -inset-[1px] bg-gradient-to-br ${link.gradient} rounded-3xl opacity-0 group-hover:opacity-75 transition-opacity duration-300 blur-sm`}
              ></div>

              {/* Card */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center gap-4">
                <div
                  className={`p-3 rounded-2xl bg-gradient-to-br ${link.gradient}`}
                >
                  <link.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p
                    className="text-gray-400 text-sm mb-1"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {link.label}
                  </p>
                  <p
                    className="text-white"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {link.value}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center pt-12 border-t border-white/10"
        >
          <p
            className="text-gray-400"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            © 2026 Himanshu Chauhan. Built with precision and
            dedication.
          </p>
        </motion.div>
      </div>
    </section>
  );
}