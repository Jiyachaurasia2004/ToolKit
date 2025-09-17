import logo1 from "../assets/logo1.PNG";
import { useState } from "react";
import {useGSAP} from "@gsap/react"
import gsap from "gsap"
export const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
   useGSAP(()=>{
      let t1 = gsap.timeline()
      t1.from("nav img",{
         y:-100,
         duration:1,
         opacity:0
      })
      t1.from("nav ul li",{
         y:-100,
         duration:0.5,
         opacity:0,
         stagger:1
      })
    })
  return (
    <nav className="w-full ">
      <div className="container mx-auto px-4 sm:px-10 py-4 flex justify-between items-center">
       
        <img src={logo1} alt="Logo" className="w-[120px] sm:w-[150px]" />

        
        <ul className="hidden md:flex space-x-6 font-semibold text-black">
          <li><a href="">Home</a></li>
          <li><a href="">Blog</a></li>
          <li><a href="">Course</a></li>
        </ul>

        
        <div className="hidden md:flex items-center space-x-4">
          <a href="" className="font-semibold">Log In</a>
          <button className="px-5 py-2 bg-black text-white rounded-full">Sign Up</button>
        </div>

       
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6 text-black"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

    \
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 font-semibold text-black">
          <a href="" className="block">Home</a>
          <a href="" className="block">Blog</a>
          <a href="" className="block">Course</a>
          <a href="" className="block">Log In</a>
          <button className="w-full mt-2 px-5 py-2 bg-black text-white rounded-full">Sign Up</button>
        </div>
      )}
    </nav>
  );
};
