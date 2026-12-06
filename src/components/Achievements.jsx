import React from "react";

const achievements = [
  {
    badge: "Winner",
    title: "Hackathon Winner",
    icon: "emoji_events",
    description:
      "Designed, engineered, and demoed a working full-stack product under a strict sprint deadline, taking home the winning spot for execution and usability.",
    highlighted: true,
  },
  {
    badge: "Volunteer",
    title: "Hackathon Volunteer",
    icon: "volunteer_activism",
    description:
      "Helped organize and support builders on the ground—assisting teams with debugging, deployments, and keeping the event running smoothly.",
  },
];

const Achievements = () => (
  <section
    id="achievements"
    className="flex flex-col items-center justify-between gap-20 py-44 px-6 md:px-12 lg:px-20 max-w-9xl md:py-24">
    <div className="flex self-start  justify-between md:col-span-4 w-full">
      <h2 className="text-4xl md:text-6xl font-bold text-brand-yellow uppercase">
        ACHIEVEMENTS
      </h2>
      <p className="mt-2  text-[15px] max-w-md leading-6 text-[#a8a8a8]">
        Building under pressure and giving back to the developer community.
      </p>
    </div>

    <div className="grid grid-cols-1 items-stretch max-w-5xl gap-6 sm:grid-cols-2 md:col-span-8">
      {achievements.map((achievement) => (
        <article
          key={achievement.title}
          className="flex h-full flex-col justify-between gap-6 rounded-xl border border-[#2e3030] bg-[#1f2020] p-6 transition-colors duration-150 ease-out hover:bg-[#242525]">
          <header className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span
                role="status"
                className={`inline-flex self-start items-center rounded px-2 py-1 text-xs font-medium ${
                  achievement.highlighted
                    ? "bg-[#f5b800] text-[#181919]"
                    : "bg-[#2e3030] text-[#f5b800]"
                }`}>
                {achievement.badge}
              </span>
              <h3 className="text-xl font-semibold text-[#ebebeb]">
                {achievement.title}
              </h3>
            </div>
            <span
              className="material-symbols-outlined text-xl text-[#f5b800]"
              aria-hidden="true">
              {achievement.icon}
            </span>
          </header>
          <p className="text-[15px] leading-6 text-[#a8a8a8]">
            {achievement.description}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default Achievements;
