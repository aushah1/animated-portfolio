import React from "react";

const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Interfaces & Client Architecture",
    icon: "web",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "palette" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React.js", icon: "deployed_code" },
      { name: "Next.js", icon: "bolt" },
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "APIs, Services & Persistence",
    icon: "dns",
    skills: [
      { name: "Node.js", icon: "terminal" },
      { name: "Express", icon: "route" },
      { name: "MongoDB", icon: "database" },
    ],
  },
];

const Skills = () => (
  <section
    id="skills"
    className="flex flex-col items-center justify-between gap-20 py-48 px-6 md:px-12 lg:px-20 max-w-9xl md:py-24">
    <div className="flex self-start gap-2 sm:gap-8 flex-col sm:flex-row justify-between md:col-span-4 w-full">
      <h2 className="text-4xl md:text-7xl font-bold text-brand-yellow uppercase">
        SKILLS
      </h2>

      <p className="max-w-md text-[11px] md:text-[15px] md:leading-6 text-[#a8a8a8]">
        Core web fundamentals, modern React frameworks, and the Node/MongoDB
        backend stack I use to ship products end to end.
      </p>
    </div>

    <div className="grid grid-cols-1 items-stretch max-w-5xl gap-6 sm:grid-cols-2 md:col-span-8">
      {skillGroups.map((group) => (
        <article
          key={group.title}
          className="flex h-full flex-col justify-between gap-6 rounded-xl border border-[#2e3030] bg-[#1f2020] p-6">
          <header className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[2.5rem] font-bold text-[#ebebeb]">
                {group.title}
              </h3>
              <p className="mt-1 text-[1rem] font-medium text-[#f5b800]">
                {group.subtitle}
              </p>
            </div>
            <span
              className="material-symbols-outlined text-xl text-[#f5b800]"
              aria-hidden="true">
              {group.icon}
            </span>
          </header>

          <ul className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <li
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-[#2e3030] bg-[#242525] px-4 py-2 text-[1rem] text-[#ebebeb]">
                <span
                  className="material-symbols-outlined text-base text-[#f5b800]"
                  aria-hidden="true">
                  {skill.icon}
                </span>
                {skill.name}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
