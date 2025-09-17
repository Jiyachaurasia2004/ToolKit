import Card1 from "../assets/Card1.PNG";
import Card2 from "../assets/Card2.PNG";
import Card3 from "../assets/Card-3.PNG";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const Course = () => {
  useGSAP(() => {
  gsap.from(".card", {
    y: 100,
    duration: 1,
    opacity: 0,
    stagger: 1,
    scrollTrigger: {
      trigger: ".cards-container", 
      start: "top 30%",
      end: "bottom 30%",
      scrub: 2, 
    },
  });
}, []);


  return (
    <div className="w-full bg-[#1f1d1d] py-[50px]">
      <div className="flex justify-center py-5 px-4 text-center">
        <h1 className="text-[32px] md:text-[50px] text-white font-semibold leading-tight">
          Popular{" "}
          <span className="text-orange-300 border-2 rounded-full border-orange-200 px-2 italic font-medium">
            Courses
          </span>
        </h1>
      </div>

      <div className="container mx-auto px-4">
        <div className="cards-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 justify-items-center">
          <div className="card w-full sm:w-[300px] flex flex-col space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
            <img src={Card1} alt="Course 1" className="w-full h-auto rounded" />
            <h2 className="font-semibold text-xl">
              Learn English: Beginning Grammar
            </h2>
            <button className="px-5 py-2 rounded-full border-2 border-gray-500 text-[12px]">
              View Course
            </button>
          </div>

          <div className="card w-full sm:w-[300px] flex flex-col space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
            <img src={Card2} alt="Course 2" className="w-full h-auto rounded" />
            <h2 className="font-semibold text-xl">
              Learn English: Beginning Grammar
            </h2>
            <button className="px-5 py-2 rounded-full border-2 border-gray-500 text-[12px] bg-orange-300">
              View Course
            </button>
          </div>

          <div className="card w-full sm:w-[300px] flex flex-col space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
            <img src={Card3} alt="Course 3" className="w-full h-auto rounded" />
            <h2 className="font-semibold text-xl">
              Learn English: Beginning Grammar
            </h2>
            <button className="px-5 py-2 rounded-full border-2 border-gray-500 text-[12px]">
              View Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
