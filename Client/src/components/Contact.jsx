

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white px-6 py-24 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="text-cyan-400 tracking-[4px] uppercase mb-4">
            Contact Me
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Let’s Connect
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Feel free to contact me for collaborations,
            creative ideas, and opportunities.
          </p>

        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="relative overflow-hidden rounded-[35px] bg-gradient-to-br from-cyan-500/20 to-white/5 border border-white/10 p-10 backdrop-blur-xl">

            {/* Glow Effect */}
            <div className="absolute top-[-60px] right-[-60px] w-44 h-44 bg-cyan-400/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">

              <h3 className="text-4xl font-bold leading-tight mb-6">
                Build Something Amazing Together.
              </h3>

              <p className="text-gray-300 text-lg leading-relaxed mb-12">
                Creating modern websites and digital
                experiences with clean UI and smooth design.
              </p>

              {/* Contact Items */}
              <div className="space-y-6">

                {/* Phone */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-2xl">
                    📞
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      Phone Number
                    </p>

                    <h4 className="text-xl font-semibold">
                      +94 740932596
                    </h4>
                  </div>

                </div>

                {/* Email */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-2xl">
                    ✉️
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      Email Address
                    </p>

                    <h4 className="text-xl font-semibold break-all">
                      linthuyalinthu@gmail.com
                    </h4>
                  </div>

                </div>

                {/* Address */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-2xl">
                    📍
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      Location
                    </p>

                    <h4 className="text-xl font-semibold">
                      Sri Lanka
                    </h4>
                  </div>

                </div>


                {/* GitHub */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-2xl">
                    💻
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      GitHub Profile
                    </p>

                    <a
                      href="https://github.com/KLinthu15"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl font-semibold hover:underline break-all"
                    >
                      github.com/KLinthu15
                    </a>
                  </div>

                </div>

              </div>

            </div>

          </div>
          {/* Right Side */}
          <div className="grid gap-6">

            {/* Card 1 */}
            <div className="group bg-white/5 border border-white/10 rounded-[32px] p-8 hover:border-cyan-400 hover:bg-white/10 transition-all duration-300 shadow-lg">

              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">
                  💡
                </div>

              </div>

              <h3 className="text-3xl font-bold mb-4 text-white">
                Creative Ideas
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                Turning modern ideas into beautiful and interactive
                digital experiences with clean UI/UX designs,
                smooth animations, and responsive layouts.
              </p>

              <div className="flex gap-3 flex-wrap">
                <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  UI/UX
                </span>

                <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300 text-sm">
                  React
                </span>

                <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300 text-sm">
                  Modern Design
                </span>
              </div>

            </div>

            {/* Card 2 */}
            <div className="group bg-gradient-to-br from-cyan-400 to-cyan-700 text-black rounded-[32px] p-8 shadow-2xl hover:scale-[1.02] transition-all duration-300">

              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center text-2xl">
                  ⚡
                </div>

                <span className="text-sm font-bold uppercase tracking-wider">
                  Available
                </span>
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Fast Response
              </h3>

              <p className="leading-relaxed font-medium mb-6">
                Usually replying within a few hours for
                project discussions, collaborations,
                freelance work, and creative inquiries.
              </p>

              <div className="flex items-center gap-4">

                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-black/20 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-black/30 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-black/40 border-2 border-white"></div>
                </div>

                <div>
                  <h4 className="font-bold text-lg">
                    24/7 Support
                  </h4>

                  <p className="text-sm text-black/70">
                    Friendly & quick communication
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}