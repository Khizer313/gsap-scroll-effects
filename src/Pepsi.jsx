import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Pepsi = () => {
  useEffect(() => {
    gsap.utils.toArray(".stack-section").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        pin: true,
        pinSpacing: false,
        scrub: true,
      });
    });
  }, []);

  return (
    <div className="bg-transparent w-full overflow-hidden font-mi">
      <section className="stack-section text-4xl md:text-6xl  font-semibold flex items-center justify-center bg-gradient-to-r from-[#00c9ff] to-[#92fe9d] w-full h-screen">
        Inspired Motion
      </section>
      <section className="stack-section text-4xl md:text-6xl  font-semibold flex items-center justify-center bg-gradient-to-r from-[#7F00FF] to-[#E100FF] w-full h-screen">
        Scroll-Driven Design
      </section>
      <section className="stack-section text-4xl md:text-6xl  font-semibold flex items-center justify-center bg-gradient-to-r from-[#1CB5E0] to-[#000851] w-full h-screen">
        Precision Animations
      </section>
      <section className="stack-section text-4xl md:text-6xl  font-semibold flex items-center justify-center bg-gradient-to-r from-[#ff4e50] to-[#f9d423] w-full h-screen">
        Thank You for Scrolling
      </section>
    </div>
  );
};

export default Pepsi;
