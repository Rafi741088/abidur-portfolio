
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiCplusplus,
  SiLinux,
} from "react-icons/si";

const skills = [
  { name: "HTML", Icon: FaHtml5, color: "#E34F26" },
  { name: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
  { name: "React.js", Icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Node.js", Icon: FaNodeJs, color: "#5FA04E" },
  { name: "C++", Icon: SiCplusplus, color: "#00599C" },
  { name: "Linux", Icon: SiLinux, color: "#FCC624" },
  { name: "Git", Icon: FaGitAlt, color: "#F05032" },
];

function SkillItem({ skill }) {
  const Icon = skill.Icon;

  return (
    <div className="marquee-skill">
      <Icon
        className="marquee-skill-icon"
        style={{ color: skill.color }}
      />
      <span>{skill.name}</span>
    </div>
  );
}

function Skills() {
  const firstRow = [...skills, ...skills];
  const secondRow = [...skills].reverse();
  const secondTrack = [...secondRow, ...secondRow];

  return (
    <section
      id="skills"
      className="skills-marquee-section py-20 overflow-hidden"
    >
      <div className="text-center px-6 mb-12">
        <p className="text-emerald-400 font-semibold tracking-widest">
          MY EXPERTISE
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
          My <span className="text-emerald-400">Skills</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Technologies and tools I work with
        </p>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-track marquee-left">
          {firstRow.map((skill, index) => (
            <SkillItem
              key={`first-${skill.name}-${index}`}
              skill={skill}
            />
          ))}
        </div>
      </div>

      <div className="marquee-wrapper mt-6">
        <div className="marquee-track marquee-right">
          {secondTrack.map((skill, index) => (
            <SkillItem
              key={`second-${skill.name}-${index}`}
              skill={skill}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
