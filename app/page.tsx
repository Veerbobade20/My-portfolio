"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Download, Code2, Briefcase, Award } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">

      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          VeerBobade.Portfolio
        </span>
        <div className="flex gap-6 text-sm font-medium text-gray-400">
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="/Veer_Bobade_Resume.pdf" download="Veer_Bobade_Resume.pdf" className="hover:text-white transition-colors">
            Download Resume
          </a>

        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">

        {/* 2. HERO SECTION */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Building <span className="text-blue-500">scalable</span> digital <br /> experiences.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-8">
              I am Veer Vijay Bobade, an aspiring Artificial Intelligence and Machine Learning professional with a strong passion for transforming data into meaningful insights. Currently pursuing my degree in AI & ML, I have developed a solid foundation in Python programming, data analysis, and database management using MySQL and Oracle. I am skilled in creating interactive dashboards and data-driven reports using Power BI, enabling clear visualization and informed decision-making. With a problem-solving mindset and a continuous learning attitude, I aim to apply my technical expertise to build intelligent, efficient, and scalable solutions that add real-world value to organizations.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/yourusername" target="_blank">
                <Github className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/veer-bobade-7036242b5/">
                <Linkedin className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox">
                <Mail className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* 3. BENTO GRID (Skills & Stats) */}
        <section id="experience" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
          <div className="md:col-span-2 p-8 rounded-3xl bg-neutral-900 border border-white/5 flex flex-col justify-between hover:border-blue-500/50 transition-all">
            <Code2 className="text-blue-500 mb-4" size={32} />
            <div>
              <h3 className="text-2xl font-bold mb-2">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {['Python Developer', 'Data Analyst', 'Power BI', 'MySQL', 'Oracle DBMS', 'Excel'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10">{skill}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 flex flex-col justify-center items-center text-center">
            <Briefcase className="text-emerald-500 mb-2" size={32} />
            <span className="text-4xl font-bold">Fresher</span>
            <span className="text-gray-400 text-sm">Years Experience</span>
          </div>
          <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 border border-white/5 flex flex-col justify-between">
            <Award className="text-white/80" size={32} />
            <h3 className="text-xl font-bold">Microsoft Certified Data Analyst Associate</h3>
          </div>
          <div className="md:col-span-2 p-8 rounded-3xl bg-neutral-900 border border-white/5">
            <h3 className="text-lg font-bold mb-4">Latest Achievement</h3>
            <a href="https://ieeexplore.ieee.org/document/10968410" target="_blank" className="text-gray-400 text-sm italic hover:text-blue-400 transition-colors flex items-center gap-2">
              "Published Research Article on IEEE Xplore"
              <ExternalLink size={18} />
            </a>
          </div>
        </section>

        {/* 4. PROJECTS SECTION */}
        <section id="projects" className="mb-24">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            Featured Projects <div className="h-[1px] w-20 bg-blue-500"></div>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Form Filling Assistant",
                description: "An intelligent assistant designed to streamline and automate the form-filling process...",
                tags: ["Next.js", "AI", "Tailwind"],
                link: "https://form-filling-assistant.vercel.app/",
                github: "#",
                image: "/project-form-filling.png"
              },
              {
                title: "University Lab Management System",
                description: "A real-time lab/inventory management system for a university lab...",
                tags: ["Next.js", "Tailwind"],
                link: "#",
                github: "#",
                image: "/project-lab-management.png"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl bg-neutral-900 border border-white/5"
              >
                <div className="h-48 overflow-hidden bg-neutral-800 transition-transform group-hover:scale-105 duration-500">
                  {project.image && (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <div className="flex gap-3">
                      <a href={project.github} target="_blank" rel="noreferrer"><Github size={18} className="text-gray-400 hover:text-white" /></a>
                      <a href={project.link} target="_blank" rel="noreferrer"><ExternalLink size={18} className="text-gray-400 hover:text-white" /></a>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        {/* --- CERTIFICATES SECTION --- */}
        <section className="mb-24 px-4">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            Verified Credentials <div className="h-[1px] w-12 bg-blue-500"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Power BI Certified",
                issuer: "Skill Course",
                date: "Dec 2025",
                id: "ID: SC-E5192FC6E5",
                image: "/Power BI Certificate.png", // <--- Path to your image in the public folder
                link: "https://your-verification-link.com", // <--- Real URL
              },
              {
                title: "Generative AI Certified",
                issuer: "Microsoft",
                date: "Dec 2025",
                id: "ID: META-9988",
                image: "/Genrative AI certificate_page-0001.jpg",
                link: "https://coursera.org/verify",
              },
              {
                title: "Hedera Certified",
                issuer: "Skills4u",
                date: "Oct 2024",
                id: "ID: FCC-7766",
                image: "/Hedera certificate_page-0001.jpg",
                link: "https://freecodecamp.org/verify",
              },
              {
                title: "ICMLAS Certificate",
                issuer: "Conference",
                date: "Mar 2024",
                id: "ID: G-445522",
                image: "/ICMLAS conf. Certificate_page-0001 (1).jpg",
                link: "#",
              },
              {
                title: "Data Analyst",
                issuer: "Microsoft",
                date: "Jan 2026",
                id: "",
                image: "/Data Analyst.jpg",
                link: "#",
              },
              {
                title: "Instagram Clone using HTML,CSS & JS",
                issuer: "DevTown",
                date: "July 2023",
                id: "ID: ND-2233",
                image: "/Devtown_page-0001.jpg",
                link: "#",
              },
              // Add more here following the same pattern
            ].map((cert, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl bg-neutral-900 border border-white/10 hover:border-blue-500/50 transition-all">

                {/* 1. THE IMAGE BOX */}
                <div className="h-48 w-full overflow-hidden bg-black flex items-center justify-center border-b border-white/5">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x200?text=Certificate+Image"; }}
                  />
                </div>

                {/* 2. THE TEXT CONTENT */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-1">{cert.title}</h3>
                  <p className="text-blue-400 text-sm mb-4">{cert.issuer}</p>

                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[10px] text-gray-500 uppercase">{cert.id}</span>

                    {/* 3. THE LINK BUTTON */}
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-bold text-white bg-white/5 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* 5. FOOTER */}
      <footer className="border-t border-white/5 py-10 text-center text-gray-500 text-sm">
        <p>© 2025 Created with ❤️ and Next.js</p>
      </footer>
    </div >
  );
}