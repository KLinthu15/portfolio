


// import { motion } from "framer-motion";

// import {
//   FaGithub,
//   FaLinkedin,
//   FaInstagram,
// } from "react-icons/fa";

// import profile from "../assets/profile.jpg";

// export default function Hero() {

//   return (

//     <section className="relative min-h-screen bg-[#020617] overflow-hidden flex items-center text-white">

//       {/* BACKGROUND GLOW */}
//       <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

//       <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full"></div>

//       {/* MAIN CONTAINER */}
//       <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

//         {/* LEFT CONTENT */}
//         <motion.div
//           initial={{
//             opacity: 0,
//             x: -100,
//           }}
//           animate={{
//             opacity: 1,
//             x: 0,
//           }}
//           transition={{
//             duration: 1,
//           }}
//         >

//           {/* SMALL TEXT */}
//           <p className="uppercase tracking-[6px] text-cyan-400 mb-6">

//             Full Stack Developer

//           </p>

//           {/* MAIN TITLE */}
//           <h1 className="text-6xl md:text-8xl font-black leading-tight">

//             Linthuya

//             <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">

//               Kirushna

//             </span>

//           </h1>

//           {/* DESCRIPTION */}
//           <p className="mt-8 text-slate-300 text-lg leading-9 max-w-xl">

//             Passionate MERN Stack Developer building
//             scalable and modern web applications
//             with beautiful UI/UX experiences.

//           </p>

//           {/* BUTTONS */}
//           <div className="mt-10 flex flex-wrap gap-5">

//             {/* PROJECT BUTTON */}
//             <a
//               href="#projects"
//               className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/30"
//             >

//               View Projects

//             </a>

//             {/* RESUME BUTTON */}
//             <a
//               href="/resume.pdf"
//               download
//               className="border border-white/10 bg-white/5 backdrop-blur-lg px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition"
//             >

//               Download Resume

//             </a>

//           </div>

//           {/* SOCIAL LINKS */}
//           <div className="flex gap-5 mt-10">

//             {/* GITHUB */}
//             <a
//               href="https://github.com/KLinthu15"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all duration-300"
//             >

//               <FaGithub size={24} />

//             </a>

//             {/* LINKEDIN */}
//             <a
//               href="https://linkedin.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all duration-300"
//             >

//               <FaLinkedin size={24} />

//             </a>

//             {/* INSTAGRAM */}
//             <a
//               href="https://instagram.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all duration-300"
//             >

//               <FaInstagram size={24} />

//             </a>

//           </div>

//         </motion.div>

//         {/* RIGHT IMAGE */}
//         <motion.div
//           initial={{
//             opacity: 0,
//             scale: 0.8,
//           }}
//           animate={{
//             opacity: 1,
//             scale: 1,
//           }}
//           transition={{
//             duration: 1,
//           }}
//           className="flex justify-center"
//         >

//           <div className="relative">

//             {/* IMAGE GLOW */}
//             <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

//             {/* PROFILE IMAGE */}
//             <motion.img
//               src={profile}
//               alt="profile"
//               className="relative w-[320px] md:w-[420px] rounded-[40px] border border-cyan-400/30 shadow-2xl shadow-cyan-500/20"
//               animate={{
//                 y: [0, -20, 0],
//               }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//               }}
//             />

//           </div>

//         </motion.div>

//       </div>

//     </section>
//   );
// }



import { motion } from "framer-motion";

import {
  FaGithub,
} from "react-icons/fa";

import profile from "../assets/profile.jpg";

export default function Hero() {

  return (

    <section className="relative min-h-screen bg-[#020617] overflow-hidden flex items-center text-white">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{
            opacity: 0,
            x: -100,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
          }}
        >

          {/* SMALL TEXT */}
          <p className="uppercase tracking-[6px] text-cyan-400 mb-6">

            Full Stack Developer

          </p>

          {/* MAIN TITLE */}
          <h1 className="text-6xl md:text-8xl font-black leading-tight">

            Linthuya

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">

              Kirushna

            </span>

          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 text-slate-300 text-lg leading-9 max-w-xl">

            Passionate MERN Stack Developer building
            scalable and modern web applications
            with beautiful UI/UX experiences.

          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-5">

            {/* PROJECT BUTTON */}
            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/30"
            >

              View Projects

            </a>

            {/* RESUME BUTTON */}
            <a
              href="/resume.pdf"
              download
              className="border border-white/10 bg-white/5 backdrop-blur-lg px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition"
            >

              Download Resume

            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="flex gap-5 mt-10">

            {/* GITHUB */}
            <a
              href="https://github.com/KLinthu15"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all duration-300"
            >

              <FaGithub size={24} />

            </a>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="flex justify-center"
        >

          <div className="relative">

            {/* IMAGE GLOW */}
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            {/* PROFILE IMAGE */}
            <motion.img
              src={profile}
              alt="profile"
              className="relative w-[320px] md:w-[420px] rounded-[40px] border border-cyan-400/30 shadow-2xl shadow-cyan-500/20"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}