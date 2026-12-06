
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Luside",
    category: "Web Application",
    description:
      "A deployed web project showcasing modern web development and user-focused interface design.",
    technologies: ["React", "JavaScript", "Web Development"],
    live: "https://luside.vercel.app/",
    github: "",
  },
  {
    title: "English Janala",
    category: "Educational Web Application",
    description:
      "An interactive English learning platform designed to make language learning more accessible.",
    technologies: ["JavaScript", "HTML", "CSS"],
    live: "https://english-janala-gilt.vercel.app/",
    github: "https://github.com/Rafi741088/English-janala",
  },
  {
    title: "Chacha Vatija Agro",
    category: "Agro E-commerce",
    description:
      "An agricultural product website designed to showcase products and provide a convenient browsing experience.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    live: "https://chacha-vatija-agro.vercel.app/",
    github: "https://github.com/Rafi741088/chacha-vatija-agro",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-16 bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-emerald-400 text-sm font-semibold tracking-[0.25em]">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Live <span className="text-emerald-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            A selection of my deployed projects. Explore my work
            and experience the live websites.
          </p>

          <div className="w-20 h-1 bg-emerald-400 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl bg-[#101827] border border-slate-700/70 hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Preview */}
              <div className="h-48 bg-[#142033] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent"></div>

                <div className="relative text-center px-5">
                  <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    LIVE PROJECT
                  </span>

                  <h3 className="text-white text-2xl font-bold mt-4">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <p className="text-emerald-400 text-xs font-semibold tracking-widest">
                  {project.category}
                </p>

                <h3 className="text-white text-xl font-bold mt-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-3 min-h-20">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-gray-300 bg-[#080d18] border border-slate-700 px-3 py-2 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-7">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-400 text-black text-sm font-semibold hover:bg-emerald-300 transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-600 text-white hover:bg-slate-700 transition"
                    >
                      <FaGithub size={18} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub */}
        <div className="text-center mt-14">
          <a
            href="https://github.com/Rafi741088"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-emerald-400 text-emerald-400 px-7 py-3 rounded-lg font-semibold hover:bg-emerald-400 hover:text-black transition"
          >
            <FaGithub size={20} />
            Explore My GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
