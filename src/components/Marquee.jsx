import React from "react";

const Marquee = () => {
  return (
    <section className="py-10 border-y border-white/5 overflow-hidden">
      <div className="marquee-container text-5xl md:text-7xl font-extrabold tracking-tighter uppercase flex">
        <div className="marquee-content pr-10">
          <span className="text-outline">FULL STACK DEVELOPER .</span> REACT
          DEVELOPER
          <span className="text-outline">. BACKEND DEVELOPER .</span> FULL STACK
          DEVELOPER .<span className="text-outline">REACT DEVELOPER .</span>{" "}
          BACKEND DEVELOPER .
          <span className="text-outline">PRODUCT BUILDER</span>
        </div>
        <div className="marquee-content">
          <span className="text-outline">FULL STACK DEVELOPER .</span> REACT
          DEVELOPER
          <span className="text-outline">. BACKEND DEVELOPER .</span> FULL STACK
          DEVELOPER .<span className="text-outline">REACT DEVELOPER .</span>{" "}
          BACKEND DEVELOPER .
          <span className="text-outline">PRODUCT BUILDER</span>
        </div>
      </div>
    </section>
  );
};

export default Marquee;
