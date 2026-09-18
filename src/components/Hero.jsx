import React from "react";

const Hero = () => {
  return (
    <section className="hero-font pt-40 pb-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl  mb-8 md:text-8xl font-black">
          Developer.
          <br />
          Builder. who
          <br />
          turns ideas into
          <br />
          <div className="w-fit">
            {" "}
            working products.
            <div className="hero-line bg-[#F5C032] md:h-5 h-3 w-full -rotate-2 "></div>
          </div>
        </h1>
        <p className="text-sm md:text-base font-medium opacity-60 mb-10 tracking-wide">
          Mern Stack Developer . React Developer . Problem Solver
        </p>
        <a
          className="inline-flex items-center gap-2  border-b-2 border-[#F5C032] text-white p-2  font-semibold hover:opacity-90 transition-all"
          href="#work">
          See the work
          <svg
            fill="none"
            height="20"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="20">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5"></path>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
