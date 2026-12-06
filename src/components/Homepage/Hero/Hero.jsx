
import img from "../../../assets/rafi.png";

import { FaReact, FaJs, FaNodeJs } from "react-icons/fa";
import {
  SiNextdotjs,
  SiCplusplus,
  SiLinux,
} from "react-icons/si";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col-reverse md:flex-row items-center justify-between gap-12 px-6 md:px-16 py-16"
    >
      {/* Left Content */}
      <div className="flex-1">

        <p className="text-emerald-400 font-semibold tracking-widest text-sm mb-5">
          HELLO, I'M ABIDUR RAHMAN
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Building
          <span className="text-emerald-400"> Digital Experiences </span>
          With Code.
        </h1>

        <div className="mt-6">
          <h2 className="text-xl md:text-2xl font-bold text-white">
            Full-Stack Engineer
          </h2>

          <p className="text-emerald-400 font-medium mt-2">
            @ NovaMatrix
          </p>
        </div>

        {/* Short Introduction */}
        <p className="text-gray-400 text-base md:text-lg mt-6 leading-8 max-w-xl">
          I build modern, responsive web applications
          with clean code and creative solutions.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#projects"
            className="btn bg-emerald-400 text-black border-0"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="btn btn-outline text-white"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Profile Image */}
      <div className="flex-1 flex justify-center">
        <div className="relative profile-tech-wrapper">

          {/* Original Glow */}
          <div className="absolute inset-0 bg-emerald-500 blur-[100px] opacity-30 rounded-full"></div>

          {/* Floating Technology Icons */}
          <div className="profile-tech-icons" aria-hidden="true">
            <div className="floating-tech tech-react">
              <FaReact />
            </div>

            <div className="floating-tech tech-js">
              <FaJs />
            </div>

            <div className="floating-tech tech-next">
              <SiNextdotjs />
            </div>

            <div className="floating-tech tech-node">
              <FaNodeJs />
            </div>

            <div className="floating-tech tech-cpp">
              <SiCplusplus />
            </div>

            <div className="floating-tech tech-linux">
              <SiLinux />
            </div>
          </div>

          {/* Profile Image */}
          <img
            src={img}
            alt="Abidur Rahman"
            className="relative z-10 w-72 md:w-[420px] rounded-2xl object-cover shadow-2xl"
          />

        </div>
      </div>
    </section>
  );
}

export default Hero;
