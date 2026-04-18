import { motion } from "motion/react";
import { Code2, Database, Cloud, Cpu } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming",
    skills: ["Python", "C++"],
    color: "from-cyan-500 to-blue-500"
  },
  {
    icon: Database,
    title: "Data & Analytics",
    skills: ["Power BI", "Pandas", "NumPy", "Matplotlib", "OpenCV"],
    color: "from-violet-500 to-purple-500"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "CI/CD"],
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Cpu,
    title: "Core CS",
    skills: ["DSA", "Computer Networks", "Operating Systems", "OOPs"],
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
    color: "from-orange-500 to-amber-500"
  },
  {
    icon: Code2,
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Jupyter", "Anaconda"],
    color: "from-indigo-500 to-blue-500"
  }
];

export function TechnicalSkills() {
  return (
    <section className="py-24 px-6 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4" style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            color: 'white'
          }}>
            Technical <span className="text-cyan-400">Arsenal</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Cutting-edge tools and technologies I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Glassmorphism card */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 h-full overflow-hidden">
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}></div>

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${category.color} mb-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl mb-4 text-white" style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700
                }}>
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
