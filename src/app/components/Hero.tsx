import { motion } from "motion/react";

export function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* AI-inspired mesh gradient background */}
      <div className="absolute inset-0 bg-[#050505]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-[128px] animate-pulse"></div>
          <div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[128px] animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[128px] animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Floating neon particles */}
        <div className="absolute inset-0">
          {/* Small glowing neon dots scattered around */}
          <motion.div
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[20%] left-[15%] w-3 h-3 bg-cyan-400 rounded-full blur-[2px] shadow-[0_0_20px_rgba(0,255,255,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, 40, 0],
              x: [0, -15, 0],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute top-[60%] left-[10%] w-2 h-2 bg-violet-400 rounded-full blur-[1px] shadow-[0_0_15px_rgba(139,92,246,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 15, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-[40%] right-[20%] w-3 h-3 bg-pink-400 rounded-full blur-[2px] shadow-[0_0_18px_rgba(244,114,182,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, 35, 0],
              x: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
            className="absolute top-[15%] right-[30%] w-2.5 h-2.5 bg-cyan-300 rounded-full blur-[1px] shadow-[0_0_16px_rgba(103,232,249,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              opacity: [0.3, 0.9, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-[70%] right-[15%] w-3 h-3 bg-purple-400 rounded-full blur-[2px] shadow-[0_0_20px_rgba(192,132,252,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, 30, 0],
              x: [0, -10, 0],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5,
            }}
            className="absolute bottom-[25%] left-[25%] w-2 h-2 bg-emerald-400 rounded-full blur-[1px] shadow-[0_0_15px_rgba(52,211,153,0.8)]"
          />
          <motion.div
            animate={{
              y: [0, -35, 0],
              x: [0, 18, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3,
            }}
            className="absolute bottom-[40%] right-[35%] w-2.5 h-2.5 bg-blue-400 rounded-full blur-[2px] shadow-[0_0_18px_rgba(96,165,250,0.8)]"
          />

          {/* Larger floating orbs */}
          <motion.div
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[30%] left-[40%] w-8 h-8 bg-cyan-500 rounded-full blur-[8px] shadow-[0_0_40px_rgba(0,255,255,0.6)]"
          />
          <motion.div
            animate={{
              y: [0, 60, 0],
              x: [0, -40, 0],
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-[35%] right-[25%] w-10 h-10 bg-violet-500 rounded-full blur-[10px] shadow-[0_0_50px_rgba(139,92,246,0.6)]"
          />
        </div>

        {/* Neural network pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, cyan 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p
            className="text-cyan-400 tracking-[0.3em] uppercase text-sm mb-6"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            AI Developer & ML Engineer
          </p>

          <h1
            className="text-6xl md:text-8xl lg:text-9xl mb-6"
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 900,
              background:
                "linear-gradient(135deg, #ffffff 0%, #00ffff 50%, #a855f7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Himanshu
            <br />
            Chauhan
          </h1>

          <p
            className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Building intelligent systems that bridge the gap
            between machine learning innovation and real-world
            impact
          </p>

          {/* Glowing CTA Button */}
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-8 py-4 text-lg"
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 600,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-gradient-to-r from-cyan-500 to-violet-600 rounded-3xl px-8 py-4">
              <span className="text-white">
                Explore My Work
              </span>
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}