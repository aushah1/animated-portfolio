import React, { useEffect, useState } from "react";

const achievements = [
  {
    badge: "Winner",
    title: "Hackathon Winner",
    icon: "emoji_events",
    description:
      "Designed, engineered, and demoed a working full-stack product under a strict sprint deadline, taking home the winning spot for execution and usability.",
    certificate: "/hacktoberfest.pdf", // image or .pdf
    highlighted: true,
  },
  {
    badge: "Volunteer",
    title: "Hackathon Volunteer",
    icon: "volunteer_activism",
    description:
      "Helped organize and support builders on the ground—assisting teams with debugging, deployments, and keeping the event running smoothly.",
    certificate: "/haven.jpg",
  },
];

const CertificateModal = ({ achievement, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const isPdf = achievement.certificate.toLowerCase().endsWith(".pdf");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${achievement.title} certificate`}>
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col gap-4 rounded-xl border border-[#2e3030] bg-[#1f2020] p-4"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#ebebeb]">
            {achievement.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="material-symbols-outlined text-[#f5b800] hover:opacity-80">
            close
          </button>
        </div>

        <div className="overflow-auto">
          {isPdf ? (
            <iframe
              src={achievement.certificate}
              title={`${achievement.title} certificate`}
              className="h-[70vh] w-full rounded-lg bg-white"
            />
          ) : (
            <img
              src={achievement.certificate}
              alt={`${achievement.title} certificate`}
              className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
};

const Achievements = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="achievements"
      className="flex flex-col items-center justify-between gap-20 py-44 px-6 md:px-8 lg:px-20 max-w-9xl md:py-24">
      <div className="flex self-start gap-2 sm:gap-8 flex-col md:flex-row justify-between md:col-span-4 w-full">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-brand-yellow uppercase">
          ACHIEVEMENTS
        </h2>
        <p className="max-w-md text-[15px] md:leading-6 text-[#a8a8a8]">
          Building under pressure and giving back to the developer community.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch max-w-5xl gap-6 sm:grid-cols-2 md:col-span-8">
        {achievements.map((achievement) => (
          <article
            key={achievement.title}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(achievement)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(achievement);
              }
            }}
            className="flex h-full cursor-pointer flex-col justify-between gap-6 rounded-xl border border-[#2e3030] bg-[#1f2020] p-6 transition-colors duration-150 ease-out hover:bg-[#242525] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b800]">
            <header className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span
                  className={`inline-flex self-start items-center rounded px-2 py-1 text-xs font-medium ${
                    achievement.highlighted
                      ? "bg-[#f5b800] text-[#181919]"
                      : "bg-[#2e3030] text-[#f5b800]"
                  }`}>
                  {achievement.badge}
                </span>
                <h3 className="text-[2rem] font-semibold text-[#ebebeb]">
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
            <span className="text-xs font-medium text-[#f5b800]">
              View certificate →
            </span>
          </article>
        ))}
      </div>

      {selected && (
        <CertificateModal
          achievement={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};

export default Achievements;
