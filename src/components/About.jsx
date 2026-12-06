import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      <div className="relative z-10 max-w-9xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <h2 className="text-4xl md:text-6xl font-bold text-brand-yellow uppercase">
            About Me
          </h2>
        </div>
        <div className="lg:col-span-8 relative lg:mt-28 ">
          {/* building → creating, shipping
              learning → experimenting, improving
              project → products, websites, ideas
              works → fix it, make it better */}
          {/* <span className="hello-float  font-script -top-8 right-0 md:right-20">
            creating, shipping
          </span>
          <span className="hello-float font-script top-20 left-40">
            experimenting, improving
          </span>
          <span className="hello-float font-script bottom-10 left-0">
            products, websites, ideas
          </span>
          <span className="hello-float font-script -bottom-4 right-1/4">
            fix it, make it better
          </span> */}
          <p className="text-2xl md:text-4xl font-medium leading-relaxed opacity-90">
            I like taking an idea, figuring out how it should work, and then
            actually{" "}
            <span className="relative">
              building{" "}
              {/* <span className="hello-float  text-2xl md:text-4xl   font-script">
                creating, shipping
              </span> */}
            </span>
            it. Most of my{" "}
            <span className="relative">
              learning{" "}
              {/* <span className="hello-float  text-2xl md:text-4xl  font-script ">
                experimenting, improving{" "}
              </span> */}
            </span>
            happens while making things. I build full stack web apps, experiment
            with new technologies, break things more often than I’d like to
            admit, and then figure out how to fix them. Whether it’s a personal{" "}
            <span className="relative">
              project{" "}
              {/* <span className="hello-float  text-2xl md:text-4xl  font-script ">
                products, websites, ideas
              </span> */}
            </span>{" "}
            or something being built for someone else, I care about the same
            things: making it look good, keeping it simple to use, and making
            sure it{" "}
            <span className="relative">
              works{" "}
              {/* <span className="hello-float  text-2xl md:text-4xl  font-script ">
                fix it, make it better
              </span> */}
            </span>{" "}
            the way it should.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
