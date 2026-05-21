

import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaFigma,
  FaGitAlt,
  FaHtml5,
 

} from "react-icons/fa";

import {
  SiMysql,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

const skills = [

  {
    name: "React",
    icon: <FaReact />,
    color: "text-cyan-400",
  },

  {
    name: "Node.js",
    icon: <FaNodeJs />,
    color: "text-green-500",
  },

  {
    name: "MySQL",
    icon: <SiMysql />,
    color: "text-blue-400",
  },

  {
    name: "Figma",
    icon: <FaFigma />,
    color: "text-pink-500",
  },

  {
    name: "Tailwind",
    icon: <SiTailwindcss />,
    color: "text-sky-400",
  },

  {
    name: "JavaScript",
    icon: <SiJavascript />,
    color: "text-yellow-400",
  },

  {
    name: "HTML",
    icon: <FaHtml5 />,
    color: "text-orange-500",
  },

  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "text-red-500",
  },
 

];

export default function Skills() {

  return (

    <section
      id="skills"
      className="relative py-32 px-6 bg-[#020617] overflow-hidden text-white"
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* TITLE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-center mb-20"
        >

          <p className="text-cyan-400 uppercase tracking-[6px] mb-4">

            My Skills

          </p>

          <h2 className="text-5xl md:text-6xl font-black">

            Technologies
            <span className="text-cyan-400">
              {" "}I Use
            </span>

          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-8">

            Modern technologies and tools I use
            to build scalable, responsive, and
            high-performance web applications.

          </p>

        </motion.div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 flex flex-col items-center justify-center shadow-xl hover:border-cyan-400/40 transition-all duration-300"
            >

              {/* ICON */}
              <div
                className={`text-6xl mb-5 ${skill.color}`}
              >

                {skill.icon}

              </div>

              {/* NAME */}
              <h3 className="text-xl font-semibold">

                {skill.name}

              </h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}