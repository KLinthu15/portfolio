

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
                      No:44 1st lane Kumarapuram Paranthan Kilinochchi, Sri Lanka
                    </h4>
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="grid gap-6">

            {/* Card 1 */}
            <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-cyan-400 transition">

              <h3 className="text-3xl font-bold mb-4">
                Creative Ideas
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Turning modern ideas into clean and interactive
                digital experiences with unique UI designs.
              </p>

            </div>

            {/* Card 2 */}
            <div className="bg-cyan-700 text-black rounded-[30px] p-8">

              <h3 className="text-3xl font-bold mb-4">
                Fast Response
              </h3>

              <p className="leading-relaxed font-medium">
                Usually replying within a few hours for
                inquiries and collaborations.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}