import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/projects.js";
import useViewTransition from "../hooks/useViewTransition";

gsap.registerPlugin(ScrollTrigger);
// Stops the pin from jumping when the mobile address bar shows or hides.
ScrollTrigger.config({ ignoreMobileResize: true });

const VerticalWord = ({ word, className = "" }) => (
  <div
    className={`vw flex flex-col items-[inherit] overflow-hidden ${className}`}
    aria-label={word}>
    {word.split("").map((ch, i) => (
      <span
        key={i}
        className="vw-char block leading-none py-[1px] [will-change:transform]">
        {ch}
      </span>
    ))}
  </div>
);

const SelectedWork = ({ onSelectProject }) => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const slidesRef = useRef([]);
  const cursorRef = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);
  const { transitionTo } = useViewTransition();

  const addSlide = (el) => {
    if (el && !slidesRef.current.includes(el)) slidesRef.current.push(el);
  };

  useLayoutEffect(() => {
    if (!cursorRef.current) return;
    if (window.matchMedia("(hover: none)").matches) return;

    gsap.set(cursorRef.current, {
      xPercent: -50,
      yPercent: -50,
      autoAlpha: 0,
      scale: 0,
    });

    quickX.current = gsap.quickTo(cursorRef.current, "x", {
      duration: 0.4,
      ease: "power3",
    });
    quickY.current = gsap.quickTo(cursorRef.current, "y", {
      duration: 0.4,
      ease: "power3",
    });

    const handleMove = (e) => {
      quickX.current(e.clientX);
      quickY.current(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const showCursorLabel = () => {
    gsap.to(cursorRef.current, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const hideCursorLabel = () => {
    gsap.to(cursorRef.current, {
      autoAlpha: 0,
      scale: 0,
      duration: 0.3,
      ease: "power3.in",
    });
  };
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".intro-line span", {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.04,
        scrollTrigger: { trigger: ".sw-intro", start: "top 75%" },
      });

      gsap.from(".vw-selected .vw-char", {
        yPercent: 120,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.03,
        scrollTrigger: { trigger: ".sw-intro", start: "top 60%" },
      });

      const total = slidesRef.current.length;
      const isMobile = window.matchMedia("(max-width: 900px)").matches;

      const SEG = isMobile ? 2.6 : 3.2; // viewport heights per slide (transition + hold)
      const START = isMobile ? 0.6 : 0.8; // hold on the first slide before moving on
      const TAIL = isMobile ? 1 : 1.2; // hold on the last slide before unpinning
      const HOLD = 1.6; // timeline units of stillness after each transition

      const pinDuration = () =>
        (START + (total - 1) * SEG + TAIL) * window.innerHeight;

      // ---- Initial state for every slide ----
      slidesRef.current.forEach((slide, i) => {
        const bg = slide.querySelector(".slide-bg");
        const img = slide.querySelector(".slide-img");
        const name = slide.querySelectorAll(".slide-name .char");
        const num = slide.querySelectorAll(".slide-num .char");
        const desc = slide.querySelector(".slide-desc");
        const label = slide.querySelector(".slide-label");
        const tags = slide.querySelectorAll(".slide-tag");
        const year = slide.querySelector(".slide-year");

        gsap.set(slide, { zIndex: i, autoAlpha: 1 });

        if (i === 0) {
          gsap.set(bg, { opacity: 1, scale: 1.05, yPercent: 0 });
          gsap.set(img, { opacity: 1, scale: 1 });
          gsap.set(name, { yPercent: 110 });
          gsap.set(num, { yPercent: 110 });
          gsap.set(desc, { y: 40, opacity: 0 });
          gsap.set(label, { y: -20, opacity: 0 });
          gsap.set(tags, { x: -30, opacity: 0 });
          gsap.set(year, { opacity: 0 });
          return;
        }

        gsap.set(slide, { autoAlpha: 0 });
        gsap.set(bg, { opacity: 1, scale: 1.15 });
        gsap.set(img, { opacity: 1, scale: 1.1 });
        gsap.set(name, { yPercent: 110 });
        gsap.set(num, { yPercent: 110 });
        gsap.set(desc, { y: 40, opacity: 0 });
        gsap.set(label, { y: -20, opacity: 0 });
        gsap.set(tags, { x: -30, opacity: 0 });
        gsap.set(year, { opacity: 0 });
      });

      // ---- Initial entry animation for first slide ----
      const first = slidesRef.current[0];
      if (first) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".sw-pin-wrap",
            start: "top 90%",
            end: "top top",
            scrub: 0.6,
          },
        });
        tl.fromTo(
          first.querySelector(".slide-bg"),
          { scale: 1.28, yPercent: 10 },
          { scale: 1.05, yPercent: 0, duration: 1.4, ease: "expo.out" },
        )
          .fromTo(
            first.querySelector(".slide-img"),
            { opacity: 0, scale: 1.15 },
            { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
            "-=1.0",
          )
          .fromTo(
            first.querySelectorAll(".slide-name .char"),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.03 },
            "-=0.9",
          )
          .fromTo(
            first.querySelectorAll(".slide-num .char"),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05 },
            "<",
          )
          .fromTo(
            first.querySelector(".slide-label"),
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
            "-=0.6",
          )
          .fromTo(
            first.querySelector(".slide-desc"),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
            "-=0.4",
          )
          .fromTo(
            first.querySelectorAll(".slide-tag"),
            { x: -30, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
              stagger: 0.08,
            },
            "-=0.5",
          )
          .fromTo(
            first.querySelector(".slide-year"),
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            "-=0.3",
          );
      }

      // ---- Pinning ----
      ScrollTrigger.create({
        trigger: ".sw-pin-wrap",
        start: "top top",
        end: () => `+=${pinDuration()}`,
        pin: ".sw-stage",
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      // ---- Slide-to-slide transitions ----
      slidesRef.current.forEach((slide, i) => {
        if (i === 0) return;
        const prev = slidesRef.current[i - 1];

        const bg = slide.querySelector(".slide-bg");
        const img = slide.querySelector(".slide-img");
        const nameChars = slide.querySelectorAll(".slide-name .char");
        const numChars = slide.querySelectorAll(".slide-num .char");
        const desc = slide.querySelector(".slide-desc");
        const label = slide.querySelector(".slide-label");
        const tags = slide.querySelectorAll(".slide-tag");
        const year = slide.querySelector(".slide-year");

        const prevBg = prev.querySelector(".slide-bg");
        const prevName = prev.querySelectorAll(".slide-name .char");
        const prevNum = prev.querySelectorAll(".slide-num .char");
        const prevDesc = prev.querySelector(".slide-desc");
        const prevLabel = prev.querySelector(".slide-label");
        const prevTags = prev.querySelectorAll(".slide-tag");
        const prevYear = prev.querySelector(".slide-year");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".sw-pin-wrap",
            start: () =>
              `top+=${(START + (i - 1) * SEG) * window.innerHeight} top`,
            end: () => `+=${window.innerHeight * SEG}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "power2.inOut" },
        });

        tl.to(slide, { autoAlpha: 1, duration: 0.35, ease: "power1.out" }, 0);

        tl.fromTo(
          bg,
          { scale: 1.18, yPercent: 4 },
          { scale: 1, yPercent: 0, duration: 1, ease: "expo.out" },
          0,
        );
        tl.fromTo(
          img,
          { scale: 1.15 },
          { scale: 1, duration: 1, ease: "expo.out" },
          0,
        );

        tl.to(
          prevBg,
          { scale: 1.22, yPercent: -6, duration: 1, ease: "power2.inOut" },
          0,
        );

        tl.to(prevName, { yPercent: -110, stagger: 0.02, duration: 0.5 }, 0)
          .to(prevNum, { yPercent: -110, stagger: 0.02, duration: 0.5 }, 0)
          .to(prevLabel, { y: -20, opacity: 0, duration: 0.35 }, 0)
          .to(prevDesc, { y: -30, opacity: 0, duration: 0.35 }, 0)
          .to(
            prevTags,
            { x: -30, opacity: 0, duration: 0.35, stagger: 0.04 },
            0,
          )
          .to(prevYear, { opacity: 0, duration: 0.3 }, 0);

        tl.to(nameChars, { yPercent: 0, duration: 0.6, stagger: 0.03 }, 0.4)
          .to(numChars, { yPercent: 0, duration: 0.6, stagger: 0.04 }, 0.4)
          .to(label, { y: 0, opacity: 1, duration: 0.45 }, 0.55)
          .to(desc, { y: 0, opacity: 1, duration: 0.5 }, 0.6)
          .to(tags, { x: 0, opacity: 1, duration: 0.45, stagger: 0.08 }, 0.65)
          .to(year, { opacity: 1, duration: 0.4 }, 0.75);

        tl.to({}, { duration: HOLD });
      });

      // ---- Subtle continuous parallax on each slide's bg ----
      slidesRef.current.forEach((slide) => {
        const bg = slide.querySelector(".slide-bg");
        gsap.to(bg, {
          yPercent: "+=6",
          ease: "none",
          scrollTrigger: {
            trigger: ".sw-pin-wrap",
            start: "top top",
            end: () => `+=${pinDuration()}`,
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (project) => {
    if (typeof onSelectProject !== "function") {
      console.warn("SelectedWork: onSelectProject prop is missing");
      return;
    }
    transitionTo(() => onSelectProject(project));
  };

  return (
    <section
      ref={rootRef}
      id="projects"
      className="sw-root relative bg-[#0b0b0b] text-[#f4f2ee] overflow-hidden">
      <div className="top flex flex-col md:flex-row gap-4 justify-between lg:p-20 p-8  bg-[#121210]">
        <h3 className="text-4xl md:text-5xl lg:text-7xl  text-brand-yellow">
          Selected Work
        </h3>
        <p className=" md:w-1/2 lg:w-1/3 text-xs md:text-sm lg:text-base">
          A collection of projects I’ve built along the way, from experiments
          that started with a random idea to products that pushed me to learn,
          rethink, and build better.
        </p>
      </div>

      <div className="sw-pin-wrap relative w-full" ref={trackRef}>
        <div className="sw-stage relative h-[100svh] w-screen overflow-hidden bg-[#0b0b0b]">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="slide absolute inset-0 w-full h-full block"
              ref={addSlide}>
              <div
                className="slide-bg absolute inset-[-6%_-4%] bg-no-repeat bg-center bg-cover [filter:grayscale(1)_brightness(0.55)_contrast(1.05)] [will-change:transform] z-[1] [backface-visibility:hidden]"
                style={{ backgroundImage: `url(${p.background})` }}
              />
              <div className="slide-scrim absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,11,11,0.35)_0%,rgba(11,11,11,0.78)_60%,rgba(11,11,11,0.92)_100%)] z-[2] pointer-events-none" />

              <div
                className="slide-content absolute inset-0 z-[3] grid grid-cols-[1fr_auto_1fr] items-center px-[3vw] gap-[3vw]
  max-[900px]:grid-cols-[1fr_auto] max-[900px]:content-center max-[900px]:items-center max-[900px]:px-[5vw] max-[900px]:gap-x-4 max-[900px]:gap-y-6">
                <div className="slide-name-wrap relative overflow-hidden justify-self-start min-w-0 max-[900px]:order-1">
                  <div className="slide-name font-medium tracking-[-0.03em] text-[clamp(2.2rem,5vw,5.6rem)] max-[900px]:text-[clamp(1.6rem,7vw,2.6rem)] leading-none text-[#f4f2ee] flex overflow-hidden">
                    {p.name.split("").map((ch, idx) => (
                      <span
                        key={idx}
                        className="char inline-block [will-change:transform]">
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="slide-center flex flex-col items-center gap-5 w-[min(46vw,640px)] max-[900px]:w-[min(72vw,420px)] max-[900px]:order-3 max-[900px]:col-span-2 max-[900px]:justify-self-center">
                  <div
                    className="slide-img-wrap w-full aspect-[4/3] max-[900px]:aspect-[1/1] overflow-hidden rounded-md relative bg-transparent cursor-none"
                    onClick={() => handleSelect(p)}
                    onMouseEnter={showCursorLabel}
                    onMouseLeave={hideCursorLabel}>
                    <div
                      className="slide-img absolute inset-0 bg-center bg-cover bg-no-repeat [will-change:transform] [backface-visibility:hidden]"
                      style={{ backgroundImage: `url(${p.image})` }}
                    />
                  </div>
                  <p className="slide-desc font-normal text-[clamp(0.95rem,1.15vw,1.15rem)] leading-[1.4] text-[#f4f2ee] text-center max-w-[34ch] m-0">
                    {p.description}
                  </p>
                  <button
                    onClick={() => handleSelect(p)}
                    className="hidden [@media(hover:none)]:block mt-1 px-5 py-2 border border-white/30 rounded-full text-[0.75rem] tracking-[0.12em] uppercase text-[#f4f2ee]">
                    View Project
                  </button>
                </div>

                <div className="slide-num-wrap overflow-hidden justify-self-end max-[900px]:order-2">
                  <div className="slide-num font-normal text-[clamp(2.2rem,5vw,5.6rem)] max-[900px]:text-[clamp(1.6rem,7vw,2.6rem)] leading-none text-[#f4f2ee] tracking-[-0.02em] flex">
                    {p.number.split("").map((ch, idx) => (
                      <span
                        key={idx}
                        className="char inline-block [will-change:transform]">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="slide-tags absolute left-[3vw] bottom-[3vw] z-[4] list-none p-0 m-0 flex flex-col gap-2 max-[900px]:hidden">
                {p.tags.map((t, idx) => (
                  <li
                    key={idx}
                    className="slide-tag text-[0.78rem] tracking-[0.16em] uppercase text-[#f4f2ee] [will-change:transform,opacity]">
                    {t}
                  </li>
                ))}
              </ul>

              <div
                className="slide-year absolute left-1/2 -translate-x-1/2 bottom-[3vw] z-[4] text-[0.85rem] tracking-[0.08em] text-[#f4f2ee]
  max-[900px]:left-[5vw] max-[900px]:translate-x-0 max-[900px]:bottom-16">
                {p.year}
              </div>

              <div className="slide-progress absolute right-[3vw] bottom-[3vw] z-[4] flex items-baseline gap-[0.35rem] text-[0.78rem] tracking-[0.16em] text-[#a8a6a2] max-[900px]:right-[5vw] max-[900px]:bottom-16">
                <span className="slide-progress-current text-[#f4f2ee]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="slide-progress-sep opacity-50">/</span>
                <span className="slide-progress-total">
                  {String(projects.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        ref={cursorRef}
        className="cursor-follow fixed top-0 left-0 z-[9999] invisible pointer-events-none [will-change:transform]">
        <div
          className="cursor-follow-inner flex items-center justify-center rounded-md
               w-20 h-20 bg-black/80 backdrop-blur-md border border-white/10
               [mix-blend-mode:difference]">
          <span className="text-white text-[0.75rem] leading-none font-medium tracking-[0.08em] uppercase text-center px-2">
            View <br /> <br /> Project
          </span>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
