import gsap from "gsap"
import { useEffect, useRef } from "react"

const Cock = () => {

    const myRef = useRef()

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
})

  return (
    <>
      
<div  className="w-full h-[100vh] bg-amber-700 text-blue-500">

    <h1 className="text-6xl"> hi i am cock page</h1>
    <button ref={myRef} className="border-2 border-amber-300 p-2 ">click me here</button>
</div>



    </>
  )
}

export default Cock
