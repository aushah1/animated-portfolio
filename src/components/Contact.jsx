import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl md:text-[10rem] font-extrabold leading-[0.9] mb-12">
          That's the work.
          <br />
          Here's the part <span className="opacity-20 italic">where</span>
          <br />I reach out
        </h2>
        <div className="flex flex-wrap gap-4">
          <a
            className="bg-brand-orange text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-all text-sm md:text-base"
            href="mailto:aushah.gw@gmail.com">
            Drop an Email
          </a>
          <a
            className="border border-white/30 px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center gap-2 text-sm md:text-base"
            href="/resume.pdf">
            Download resume
            <svg
              fill="none"
              height="16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="16">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5"></path>
            </svg>
          </a>
          <a
            className="border border-white/30 px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all text-sm md:text-base"
            href="https://www.linkedin.com/in/aushahgw">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
