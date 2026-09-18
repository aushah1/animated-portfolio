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
      <section className="relative h-screen w-full bg-[#0f0e0e] overflow-x-hidden">
        {/* Back nav */}
        <button
          onClick={handleBack}
          style={{ position: "fixed", top: "2rem", left: "3rem", zIndex: 50 }}
          className="back-btn group flex items-center gap-2 text-[0.85rem] tracking-[0.14em] uppercase text-[#f4f2ee] bg-[#0f0e0e]/60 backdrop-blur-sm px-4 py-2 rounded-full hover:text-[#f4f2ee] hover:bg-[#0f0e0e]/90 transition-colors duration-300 cursor-pointer">
          <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to Work
        </button>
        <div className="sectionContainer h-full w-full flex pt-28 pb-16 px-12">
          <div className="firstSegment h-full w-[10%]">
            <TextReveal>
              <h3 className="text-[2rem] text-[#f4f2ee]/60 font-normal">
                {project.number}
              </h3>
            </TextReveal>
          </div>

          <div className="secondSegment h-[85%] w-[30%]">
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

          <div className="thirdSegment pl-[8rem] h-[85%] w-[60%] flex flex-col justify-end">
            <div className="heading">
              <TextReveal delay="0.8" ease="power4.out" splitBy="chars">
                <h1 className="text-[5rem] leading-[1.1] font-medium tracking-[-0.03em] text-[#f4f2ee]">
                  {project.title}
                </h1>
              </TextReveal>
            </div>

            <div className="subHeading flex flex-wrap gap-x-8 gap-y-2 mt-6">
              {project.tags.map((tag, idx) => (
                <TextReveal key={idx} delay="0.85" splitBy="words">
                  <span className="text-[0.85rem] tracking-[0.16em] uppercase text-[#f4f2ee]/70">
                    {tag}
                  </span>
                </TextReveal>
              ))}
              <TextReveal delay="0.85" splitBy="chars">
                <span className="text-[0.85rem] tracking-[0.16em] uppercase text-[#f4f2ee]/70">
                  {project.year}
                </span>
              </TextReveal>
            </div>

            <div className="description mt-8 w-[70%] text-balance">
              <TextReveal delay="0.85" splitBy="lines">
                <p className="text-[1.5rem] leading-[1.3] text-[#f4f2ee]/85 font-normal">
                  {project.longDescription}
                </p>
              </TextReveal>
            </div>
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
        className="group relative h-screen flex flex-col items-center justify-center w-full bg-[#0b0b0b] cursor-pointer overflow-hidden">
        <span className="text-[0.85rem] tracking-[0.2em] uppercase text-[#f4f2ee]/50 mb-4">
          Next Project
        </span>
        <h1 className="text-[6vw] leading-none font-medium tracking-[-0.03em] text-[#f4f2ee] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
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
