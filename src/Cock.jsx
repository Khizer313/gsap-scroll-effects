import gsap from "gsap";
import { useEffect, useRef } from "react";

const Cock = () => {
  const myRef = useRef();


useEffect(()=>{
    gsap.from(myRef.current,{
        y:-100,
        scale:0,
        opacity:0,
        ease:'bounce.out'
    })
    gsap.to(myRef.current,{
        y:0,
        duration:1,
        scale:1,
        opacity:1,
        ease:'bounce.out',
        
    })
},[])

  return (
    
    <div className="w-full h-[100vh] bg-gradient-to-br from-[#111] via-[#333] to-[#000] flex flex-col items-center justify-center font-mi text-white">
      <h1 ref={myRef} className="text-4xl md:7xl mb-10 font-semibold tracking-wide">
        Smooth Interaction
      </h1>
      <button
        
        className="border-2 border-white/40 px-8 py-3 rounded-full hover:bg-white hover:text-black transition duration-300 text-xl"
      >
        Welcome
      </button>
    </div>
  );
};

export default Cock;
