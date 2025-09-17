import learn from "../assets/learn.PNG"
import { IoMdCheckmark } from "react-icons/io";
export const Blogs =()=>{
    return <>
       <section className="w-full py-[70px] md:flex flex-wrap  items-center justify-center md:px-[100px]">
                <div className="container px-5 md:px-[100px] w-full md:w-1/2 flex justify-center gap-4 flex-col">
                  <h1 className="font-semibold text-[50px]">Its easy to start <span className="px-4 italic font-medium bg-orange-300 border-2 border-black rounded-full">Learning</span> </h1>
                  <p className="text-gray-600 text-[15px]"> Our Sign-In Process Lets You Start Your Learning Journey Without Much Hassle. Our Aim To Create A Greate Learning Experience For You.</p>
                  <div className="font-semibold flex gap-5"><span ><IoMdCheckmark className="h-5 w-5  bg-orange-300 rounded-full text-[10px]"/></span>Create Account</div>
                   <div className="font-semibold flex gap-5"><span ><IoMdCheckmark className="h-5 w-5  bg-orange-300 rounded-full text-[10px]"/></span>Purchase Lesson</div>
                    <div className="font-semibold flex gap-5"><span ><IoMdCheckmark className="h-5 w-5  bg-orange-300 rounded-full text-[10px]"/></span>Start Learning</div>
               </div>
               <div className="container mx-auto w-full md:w-1/2"> 
                  <img src={learn} alt="" />
               </div>
              
            </section>
    </>
}