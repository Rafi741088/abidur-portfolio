
import {
  FaSchool,
  FaLaptopCode,
} from "react-icons/fa";

function Education() {
  const education = [
    {
      degree: "Diploma in Engineering",
      field: "Computer Science & Technology",
      status: "Completed",
      icon: <FaLaptopCode />,
      description:
        "Completed Diploma in Engineering with a focus on Computer Science & Technology.",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      field: "Secondary Education",
      status: "Completed",
      icon: <FaSchool />,
      description:
        "Successfully completed secondary school education.",
    },
  ];

  return (
    <section
      id="education"
      className="py-24 px-6 md:px-16 bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-emerald-400 text-sm font-semibold tracking-[0.25em]">
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            My <span className="text-emerald-400">Education</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            My academic background and educational achievements.
          </p>

          <div className="w-20 h-1 bg-emerald-400 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Education Timeline */}
        <div className="max-w-3xl mx-auto relative">

          <div className="absolute left-6 md:left-8 top-8 bottom-8 w-px bg-slate-700"></div>

          <div className="space-y-8">
            {education.map((item) => (
              <div
                key={item.degree}
                className="relative pl-16 md:pl-20"
              >
                {/* Icon */}
                <div className="absolute left-0 top-6 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-[#101827] border border-emerald-400/40 text-emerald-400 flex items-center justify-center text-xl md:text-2xl z-10">
                  {item.icon}
                </div>

                {/* Card */}
                <div className="p-6 md:p-8 rounded-2xl bg-[#101827] border border-slate-700/70 hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-1">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-emerald-400 text-xs font-semibold tracking-widest">
                      EDUCATION
                    </span>

                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-2 rounded-full">
                      ✓ {item.status}
                    </span>
                  </div>

                  <h3 className="text-white text-xl md:text-2xl font-bold mt-5">
                    {item.degree}
                  </h3>

                  <p className="text-emerald-400 font-medium mt-2">
                    {item.field}
                  </p>

                  <p className="text-gray-400 text-sm leading-7 mt-4">
                    {item.description}
                  </p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;
