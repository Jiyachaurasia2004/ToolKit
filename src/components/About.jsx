import sart from "../assets/sart-img.PNG"
export const About = ()=>{
    return <>
      <section className="w-full py-[50px] md:flex flex-wrap bg-orange-50  items-center justify-center md:px-[100px]">
         <div className="container mx-auto w-full md:w-1/2"> 
            <img src={sart} alt="" />
         </div>
         <div className="container px-5 md:px-[100px] w-full md:w-1/2 flex justify-center gap-4 flex-col">
            <h1 className="font-semibold text-[50px]">We Provide <span className="px-4 italic font-medium bg-orange-300 border-2 border-black rounded-full">Smart</span> Online Education</h1>
            <p> Possimus nulla vitae veniam deserunt consequuntur? Quas tempore odio quia, quasi facilis ratione nobis debitis! Molestiae quia ex vel nesciunt repudiandae placeat!</p>
         </div>
      </section>
    </>
}