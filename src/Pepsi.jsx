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
        markers: false,
      });
    });
  }, []);

  return (
    <div className="bg-transparent w-full overflow-hidden">
      <section className="stack-section text-6xl flex items-center justify-center bg-green-400 w-full h-screen">
        Hello Page 5
      </section>
      <section className="stack-section text-6xl flex items-center justify-center bg-purple-400 w-full h-screen">
        Hello Page 6
      </section>
      <section className="stack-section text-6xl flex items-center justify-center bg-blue-400 w-full h-screen">
        Hello Page 7
      </section>
      <section className="stack-section text-6xl flex items-center justify-center bg-green-800 w-full h-screen">
        Last Page
      </section>
    </div>
  );
};

export default Pepsi;
