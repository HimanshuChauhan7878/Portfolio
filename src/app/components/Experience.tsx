import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";

const timeline = [
  {
    type: "education",
    icon: GraduationCap,
    title: "Integrated M.Tech in Artificial Intelligence",
    organization: "Vellore Institute of Technology",
    period: "Oct 2022 – Present",
    details: "CGPA: 8.56/10",
    color: "from-cyan-500 to-blue-500"
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "AISSCE (PCM)",
    organization: "Ambuja Public School, Rabriyawas, Rajasthan",
    period: "2022",
    details: "Grade: 74.4%",
    color: "from-violet-500 to-purple-500"
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "AISSE",
    organization: "Ambuja Public School, Rabriyawas, Rajasthan",
    period: "2020",
    details: "Grade: 82.6%",
    color: "from-pink-500 to-rose-500"
  }
];

export function Experience() {
  return (
    <section className="py-24 px-6 bg-[#050505] relative">
      <div className="max-w-5xl mx-auto">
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
            Education <span className="text-cyan-400">Journey</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Academic foundation driving innovation
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 via-violet-500 to-pink-500"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content */}
                <div className={`flex-1 ${
                  index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                } pl-20 md:pl-0 text-left`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="inline-block"
                  >
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6">
                      <h3 className="text-xl mb-2 text-white" style={{ 
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 700
                      }}>
                        {item.title}
                      </h3>
                      <p className="text-cyan-400 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {item.organization}
                      </p>
                      <p className="text-gray-400 text-sm mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {item.period}
                      </p>
                      <p className="text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {item.details}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Glowing node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="relative"
                  >
                    {/* Glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-full blur-md opacity-75`}></div>
                    
                    {/* Icon container */}
                    <div className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for opposite side */}
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
