"use client";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import gsap, { ScrollTrigger, useGSAP } from "../libs/gsap";
import useViewTransition from "../hooks/useViewTransition";

const ProjectPage = ({ project, nextProject, onSelectProject, onBack }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const { transitionTo } = useViewTransition();

  useGSAP(
    () => {
      const sections = gsap.utils.toArray("section");

      gsap.to(imageRef.current, {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        duration: 1.6,
        ease: "expo.out",
        delay: 0.7,
      });

      gsap.from(".back-btn", {
        y: -12,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.4,
      });

      sections.forEach((section, idx) => {
        const container = section.children[0];

        gsap.to(container, {
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        });

        if (idx === sections.length - 1) return;

        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });
      });
    },
    { scope: containerRef },
  );

  const handleNext = () => {
    transitionTo(() => onSelectProject(nextProject));
  };

  const handleBack = () => {
    transitionTo(() => onBack());
  };

  return (
    <main ref={containerRef}>
      <section className="relative min-h-screen h-auto md:h-screen w-full bg-[#0f0e0e] overflow-x-hidden">
        {/* Back nav */}
        <button
          onClick={handleBack}
          className="back-btn fixed top-20 left-4 md:top-8 md:left-12 z-50 group flex items-center gap-2 text-[0.75rem] md:text-[0.85rem] tracking-[0.14em] uppercase text-[#f4f2ee] bg-[#0f0e0e]/60 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full hover:text-[#f4f2ee] hover:bg-[#0f0e0e]/90 transition-colors duration-300 cursor-pointer">
          <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to Work
        </button>
        <div className="sectionContainer min-h-screen h-auto md:h-full w-full flex flex-col md:flex-row gap-8 md:gap-0 pt-32 md:pt-28 pb-12 md:pb-16 px-5 sm:px-8 md:px-12">
          <div className="firstSegment h-auto md:h-full w-full md:w-[10%]">
            <TextReveal key={`${project.id}-number`}>
              <h3 className="text-[1.5rem] md:text-[2rem] text-[#f4f2ee]/60 font-normal">
                {project.number}
              </h3>
            </TextReveal>
          </div>

          <div className="secondSegment h-[40vh] min-h-[220px] max-h-[440px] md:h-[85%] md:min-h-0 md:max-h-none w-full md:w-[30%]">
            <div className="imageDiv overflow-hidden h-full w-full rounded-sm">
              <img
                ref={imageRef}
                style={{ clipPath: "inset(0 0 100% 0)" }}
                className="h-full scale-[1.7] w-full object-cover [filter:grayscale(0.15)]"
                src={project.image}
                alt={project.title}
              />
            </div>
          </div>

          <div className="thirdSegment pl-0 md:pl-[8rem] h-auto md:h-[85%] w-full md:w-[60%] flex flex-col justify-end">
            <div className="heading">
              <TextReveal
                key={`${project.id}-title`}
                delay="0.8"
                ease="power4.out"
                splitBy="chars">
                <h1 className="text-[clamp(2.75rem,8vw,5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f2ee] break-words">
                  {project.title}
                </h1>
              </TextReveal>
            </div>

            <div className="subHeading flex flex-wrap gap-x-8 gap-y-2 mt-6">
              {project.tags.map((tag, idx) => (
                <TextReveal
                  key={`${project.id}-tag-${idx}`}
                  delay="0.85"
                  splitBy="words">
                  <span className="text-[0.85rem] tracking-[0.16em] uppercase text-[#f4f2ee]/70">
                    {tag}
                  </span>
                </TextReveal>
              ))}
              <TextReveal
                key={`${project.id}-year`}
                delay="0.85"
                splitBy="chars">
                <span className="text-[0.85rem] tracking-[0.16em] uppercase text-[#f4f2ee]/70">
                  {project.year}
                </span>
              </TextReveal>
            </div>

            <div className="description mt-6 md:mt-8 w-full md:w-[70%] text-balance">
              <TextReveal
                key={`${project.id}-desc`}
                delay="0.85"
                splitBy="lines">
                <p className="text-[1.1rem] sm:text-[1.25rem] md:text-[1.5rem] leading-[1.35] text-[#f4f2ee]/85 font-normal">
                  {project.longDescription}
                </p>
              </TextReveal>
            </div>
            {(project.liveLink || project.github) && (
              <div className="projectLinks flex flex-wrap items-center gap-4 mt-8 md:mt-10">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group flex items-center gap-2 text-[0.8rem] tracking-[0.14em] uppercase text-[#0f0e0e] bg-[#f4f2ee] px-5 py-3 rounded-full hover:bg-[#f4f2ee]/85 transition-colors duration-300">
                    Live Site
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group flex items-center gap-2 text-[0.8rem] tracking-[0.14em] uppercase text-[#f4f2ee] border border-[#f4f2ee]/40 px-5 py-3 rounded-full hover:border-[#f4f2ee] hover:bg-[#f4f2ee]/10 transition-colors duration-300">
                    GitHub Repo
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* {project.gallery.map((elem, idx) => {
        return (
          <section key={idx} className="h-screen w-full overflow-hidden">
            <div
              style={{ transformOrigin: "bottom left" }}
              className="sectionContainer rotate-[30deg] h-full w-full ">
              <img className="h-full w-full object-cover" src={elem} alt="" />
            </div>
          </section>
        );
      })} */}

      <footer
        onClick={handleNext}
        className="group relative min-h-[70vh] md:h-screen flex flex-col items-center justify-center w-full bg-[#0b0b0b] px-5 text-center cursor-pointer overflow-hidden">
        <span className="text-[0.85rem] tracking-[0.2em] uppercase text-[#f4f2ee]/50 mb-4">
          Next Project
        </span>
        <h1 className="text-[clamp(2.5rem,10vw,6rem)] leading-none font-medium tracking-[-0.03em] text-[#f4f2ee] break-words transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {nextProject.title}
        </h1>
        <span className="mt-6 text-[0.85rem] tracking-[0.14em] uppercase text-[#f4f2ee]/60 flex items-center gap-2 transition-all duration-300 group-hover:gap-4 group-hover:text-[#f4f2ee]">
          View Project
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </footer>
    </main>
  );
};

export default ProjectPage;
