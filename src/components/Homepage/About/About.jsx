
import {
  FaCode,
  FaLaptopCode,
  FaLightbulb,
  FaBriefcase,
  FaUsers,
  FaRocket,
} from "react-icons/fa";

function About() {
  const highlights = [
    {
      icon: <FaCode />,
      title: "Clean Code",
      description: "Writing structured, maintainable and efficient code.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description: "Building modern and responsive web experiences.",
    },
    {
      icon: <FaLightbulb />,
      title: "Problem Solving",
      description: "Turning ideas and challenges into practical solutions.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-16 bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-emerald-400 text-sm font-semibold tracking-[0.25em]">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            About <span className="text-emerald-400">Me</span>
          </h2>

          <div className="w-20 h-1 bg-emerald-400 rounded-full mx-auto mt-6"></div>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* Introduction */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
              Passionate About Building
              <span className="text-emerald-400">
                {" "}Digital Solutions.
              </span>
            </h3>

            <p className="text-gray-400 leading-8 mt-6">
              I'm Abidur Rahman, a Full-Stack Engineer at NovaMatrix.
              I enjoy developing modern, responsive, and user-friendly
              web applications that solve real-world problems.
            </p>

            <p className="text-gray-400 leading-8 mt-4">
              My interests include frontend development, backend
              technologies, problem-solving, and continuously
              improving my technical skills. I believe in writing
              clean code and creating meaningful digital experiences.
            </p>

            {/* Career Focus */}
            <div className="mt-8 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-400/10 text-emerald-400 flex items-center justify-center text-xl">
                <FaRocket />
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  My Career Focus
                </h4>
                <p className="text-gray-400 text-sm leading-7 mt-1">
                  Growing as a skilled Full-Stack Engineer and
                  building reliable digital products.
                </p>
              </div>
            </div>
          </div>

          {/* Experience Cards */}
          <div className="space-y-5">

            {/* Current Role */}
            <div className="p-6 rounded-2xl bg-[#101827] border border-slate-700/70 hover:border-emerald-400/60 transition duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-400/10 text-emerald-400 flex items-center justify-center text-xl">
                  <FaBriefcase />
                </div>

                <div>
                  <p className="text-emerald-400 text-xs font-semibold tracking-widest">
                    CURRENT POSITION
                  </p>

                  <h3 className="text-white text-xl font-bold mt-2">
                    Full-Stack Engineer
                  </h3>

                  <p className="text-gray-400 mt-1">
                    NovaMatrix
                  </p>
                </div>
              </div>
            </div>

            {/* Previous Role */}
            <div className="p-6 rounded-2xl bg-[#101827] border border-slate-700/70 hover:border-emerald-400/60 transition duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-400/10 text-emerald-400 flex items-center justify-center text-xl">
                  <FaUsers />
                </div>

                <div>
                  <p className="text-emerald-400 text-xs font-semibold tracking-widest">
                    PREVIOUS LEADERSHIP EXPERIENCE
                  </p>

                  <h3 className="text-white text-xl font-bold mt-2">
                    Former Director
                  </h3>

                  <p className="text-gray-300 mt-1">
                    Pulkuri Asor
                  </p>

                  <p className="text-gray-500 text-sm mt-2">
                    Patuakhali, Bangladesh
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Professional Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-20">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl bg-[#101827] border border-slate-700/70 hover:border-emerald-400/60 hover:-translate-y-1 transition duration-300"
            >
              <div className="text-emerald-400 text-2xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-white text-lg font-bold">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
