import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Fanta = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray(".panel");
    const totalSections = sections.length;

    gsap.to(sections, {
      xPercent: -100 * (totalSections - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${containerRef.current.offsetWidth * totalSections}`,
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div
      ref={containerRef}
      className="horizontal-scroll-container flex h-screen w-[400vw] overflow-hidden font-mi"
    >
      {/* Panel 1 */}
      <section className="panel w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#ff7b00] to-[#ff3c00] text-white">
        <h1 className="text-7xl font-bold mb-8 tracking-wide">Creative Motion</h1>
        <p className="text-xl text-white/80">Scroll to explore my world of smooth animations</p>
        <div className="whitespace-nowrap border-t border-white/40 mt-10 text-4xl animate-marquee">
          <span className="mx-6">React</span>
          <span className="mx-6">Next.js</span>
          <span className="mx-6">GSAP</span>
          <span className="mx-6">Tailwind</span>
          <span className="mx-6">Creativity</span>
        </div>
      </section>

      {/* Panel 2 */}
      <section className="panel w-screen h-screen flex flex-col items-center justify-center bg-[#0f0f0f] text-white">
        <h1 className="text-4xl md:w-6xl font-semibold">Fluid Design</h1>
        <p className="text-xl md:2xl: text-gray-400 mt-4">Built for elegance and motion</p>
      </section>

      {/* Panel 3 */}
      <section className="panel w-screen h-screen flex flex-col items-center justify-center bg-[#222] text-white">
        <h1 className="text-4xl md:w-6xl font-semibold">Dynamic Experience</h1>
        <p className="text-xl text-gray-400 mt-4">Every scroll tells a story</p>
      </section>

      {/* Panel 4 */}
      <section className="panel w-screen h-screen flex flex-col items-center justify-center bg-[#333] text-white">
        <h1 className="text-4xl md:w-6xl font-semibold">Motion Meets Simplicity</h1>
        <p className="text-xl text-gray-400 mt-4">Clean. Fast. Interactive.</p>
      </section>
    </div>
  );
};

export default Fanta;
