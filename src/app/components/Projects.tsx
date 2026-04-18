import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "LinkedIn Post Automation",
    description: "End-to-end Python automation pipeline for LinkedIn content posting, integrating browser automation with AI-assisted text generation.",
    tech: ["Python", "Selenium", "Ollama"],
    highlights: [
      ">95% execution success rate",
      "40% reduction in execution failures",
      "AI-driven content generation"
    ],
    gradient: "from-cyan-500 to-blue-600",
    githubLink: "https://github.com/HimanshuChauhan7878/linkedin-post-automation"
  },
  {
    title: "ML-Based Autism Skills Training Games",
    description: "Real-time gesture recognition system processing 30 FPS video streams with sub-200ms latency for autism skill training.",
    tech: ["React", "Python", "OpenCV", "MediaPipe"],
    highlights: [
      "30 FPS processing",
      "Sub-200ms latency",
      "40% responsiveness improvement"
    ],
    gradient: "from-violet-500 to-purple-600",
    githubLink: "https://github.com/HimanshuChauhan7878/ASD"
  },
  {
    title: "Panoptic Image Segmentation",
    description: "End-to-end image analytics pipeline processing 1K+ images with advanced segmentation using PyTorch and Detectron2.",
    tech: ["PyTorch", "Detectron2"],
    highlights: [
      "<300ms inference latency",
      "25% latency improvement",
      "20% memory optimization"
    ],
    gradient: "from-pink-500 to-rose-600",
    githubLink: "https://github.com/HimanshuChauhan7878/Panoptic-Image-Segmentation"
  },
  {
    title: "BenchForge",
    description: "ML benchmarking and analytics tool built during MERN X AI Hackathon 2025, ranked among top teams.",
    tech: ["MERN Stack", "AI/ML"],
    highlights: [
      "Top team ranking",
      "Rapid prototyping",
      "Data-driven experimentation"
    ],
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "Eventra",
    description: "Led a 5-member team to build event management platform, placing Top 10 among 150 teams in Summer of Codefest 2025.",
    tech: ["Full Stack"],
    highlights: [
      "Top 10 out of 150 teams",
      "Cross-functional leadership",
      "End-to-end delivery"
    ],
    gradient: "from-orange-500 to-amber-600"
  },
  {
    title: "ASD Early Detection Research",
    description: "Conference paper on early detection of Autism Spectrum Disorder traits using ML, submitted to ICRAIME 2025.",
    tech: ["Machine Learning", "Data Analysis"],
    highlights: [
      "Conference submission",
      "Data collection pipelines",
      "Statistical analysis"
    ],
    gradient: "from-indigo-500 to-blue-600"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[160px] opacity-20"></div>
      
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
            Featured <span className="text-violet-400">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Innovation meets execution in real-world applications
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              {/* Neon border effect */}
              <div className={`absolute -inset-[1px] bg-gradient-to-br ${project.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}></div>
              
              {/* Card */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl text-white pr-4" style={{ 
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700
                  }}>
                    {project.title}
                  </h3>
                  {project.githubLink && (
                    <div className="flex gap-2 shrink-0">
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className={`p-2 rounded-xl bg-gradient-to-br ${project.gradient} cursor-pointer`}
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.a>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {project.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient}`}></div>
                      <span className="text-sm text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {tech}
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