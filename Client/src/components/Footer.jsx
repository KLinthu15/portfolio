import { FaArrowUp } from "react-icons/fa";

export default function Footer() {

  return (

    <footer className="border-t border-white/10 py-8 px-6 text-slate-400">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        {/* COPYRIGHT */}
        <p className="text-center md:text-left">

          © 2026 Linthuya Kirushna
          <span className="text-cyan-400">

            {" "}Kilinochchi, Sri Lanka.

          </span>

        </p>

        {/* BACK TO TOP */}
        <a
          href="#"
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
        >

          Back to Top

          <FaArrowUp />

        </a>

      </div>

    </footer>
  );
}