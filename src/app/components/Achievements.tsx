import { motion } from "motion/react";
import { Trophy, Award, Code, BookOpen, Target, Github } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "MERN X AI Hackathon 2025",
    description: "Built BenchForge, an ML benchmarking and analytics tool; ranked among top teams",
    tag: "Hackathon Winner",
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    icon: Award,
    title: "Summer of Codefest 2025",
    description: "Led a 5-member cross-functional team to build Eventra, placing Top 10 among 150 teams",
    tag: "Top 10",
    gradient: "from-cyan-400 to-blue-500"
  },
  {
    icon: Code,
    title: "Competitive Programming",
    description: "Solved 150+ DSA problems on LeetCode and GeeksforGeeks",
    tag: "150+ Problems",
    gradient: "from-violet-400 to-purple-500"
  },
  {
    icon: BookOpen,
    title: "Applied Machine Learning in Python",
    description: "Certification from University of Michigan via Coursera",
    tag: "Certified",
    gradient: "from-emerald-400 to-teal-500",
    link: "https://github.com/HimanshuChauhan7878/University-of-Michigan"
  },
  {
    icon: Target,
    title: "Kaggle Dataset Creator",
    description: "Contributing to the data science community through curated datasets",
    tag: "Open Source",
    gradient: "from-pink-400 to-rose-500"
  },
  {
    icon: BookOpen,
    title: "Research Publication",
    description: "Conference Paper submitted to ICRAIME 2025: Early Detection of ASD Traits using ML",
    tag: "Research",
    gradient: "from-indigo-400 to-blue-500",
    link: "https://github.com/HimanshuChauhan7878/ASD-Certificate"
  }
];

export function Achievements() {
  return (
    <section className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-[160px] opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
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
            Achievements & <span className="text-violet-400">Recognition</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Milestones that define excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-[1px] bg-gradient-to-br ${achievement.gradient} rounded-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-md`}></div>
              
              {/* Card */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 h-full">
                {/* Icon and Tag */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${achievement.gradient}`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${achievement.gradient} text-white text-xs`} style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
                      {achievement.tag}
                    </span>
                    {achievement.link && (
                      <motion.a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className={`p-2 rounded-xl bg-gradient-to-br ${achievement.gradient}`}
                      >
                        <Github className="w-4 h-4 text-white" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl mb-3 text-white" style={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700
                }}>
                  {achievement.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}