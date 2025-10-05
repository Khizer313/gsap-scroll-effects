import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Fanta = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray(".panel"); // select all panels
    const totalSections = sections.length;

    gsap.to(sections, {
      xPercent: -100 * (totalSections - 1), // move horizontally
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true, // pin while scrolling
        scrub: 1, // smooth scrolling
        end: () => `+=${containerRef.current.offsetWidth * totalSections}`, // scroll distance
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="horizontal-scroll-container  flex h-screen w-[400vw] overflow-hidden"
      >
        {/* Panel 1 */}
        <section className="panel w-screen h-screen flex items-center justify-center bg-orange-400 text-white text-6xl">
          <div>
            <h1>I am Fanta Page</h1>
            <div className="whitespace-nowrap border-2 border-amber-500 mt-10 text-5xl animate-marquee">
              <span className="mx-6">React JS</span>
              <span className="mx-6">Next JS</span>
              <span className="mx-6">Node JS</span>
              <span className="mx-6">GSAP</span>
              <span className="mx-6">Tailwind</span>
            </div>
          </div>
        </section>

        {/* Panel 2 */}
        <section className="panel w-screen h-screen flex items-center justify-center bg-[#111] text-6xl text-white">
          <h1>hello page 2</h1>
        </section>

        {/* Panel 3 */}
        <section className="panel w-screen h-screen flex items-center justify-center bg-[#222] text-6xl text-white">
          <h1>hello page 3</h1>
        </section>

        {/* Panel 4 */}
        <section className="panel w-screen h-screen flex items-center justify-center bg-[#333] text-6xl text-white">
          <h1>hello page 4</h1>
        </section>
      </div>
    </>
  );
};

export default Fanta;
