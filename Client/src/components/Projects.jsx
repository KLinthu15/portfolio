

const projects = [
  {
    title: "Student Management System",
    desc: "Modern MERN dashboard with authentication, Cloudinary uploads, analytics, and role-based access.",
    tech: ["React", "Node.js", "Supabase", "Tailwind", "Postman"],
    live: "#",
  },

  {
    title: "E-Commerce Website",
    desc: "Full stack ecommerce platform with cart, payments, admin dashboard, and responsive UI.",
    tech: ["React", "Express", "Mysql", "JavaScript", "Postman"],
    live: "#",
  },

  {
    title: "Portfolio Website",
    desc: "Personal portfolio with smooth animations, responsive layout, and modern glassmorphism design.",
    tech: ["React", "Tailwind"],
    live: "#",
  },
];

const experiences = [
  {
    role: "Frontend Developer",
    company: "Self Projects",
    period: "2026 - Present",
    desc: "Building responsive and modern web applications using React and Tailwind CSS.",
  },

  {
    role: "Full Stack Developer",
    company: "Self Projects",
    period: "2026 - Present",
    desc: "Developed full stack applications with authentication, APIs, and database integration.",
  },
];

export default function ProjectsAndExperience() {
  return (
    <section
      id="projects"
      className="relative py-28 px-6 bg-[#020617] text-white overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-24">
          <p className="text-cyan-400 uppercase tracking-[6px] text-sm">
            Portfolio
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Projects & Experience
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-8">
            Passionate MERN Stack Developer creating modern,
            scalable, and responsive web applications with
            clean UI and powerful backend systems.
          </p>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-4xl font-bold mb-14">
            Featured Projects
          </h3>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:-translate-y-3 hover:border-cyan-400/40 transition duration-500"
              >
                {/* Glow */}
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition">
                  🚀
                </div>

                <h4 className="text-3xl font-bold">
                  {project.title}
                </h4>

                <p className="mt-5 text-slate-300 leading-8">
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mt-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-500/10 text-cyan-300 border border-cyan-400/20 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-10">
                  <a
                    href={project.live}
                    className="bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl font-semibold transition"
                  >
                    Live Demo
                  </a>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-32">
          <h3 className="text-4xl font-bold mb-14">
            Experience
          </h3>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <div
                key={exp.role}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400/30 transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h4 className="text-2xl font-bold">
                      {exp.role}
                    </h4>

                    <p className="text-cyan-400 mt-2">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-slate-400">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-6 text-slate-300 leading-8">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
