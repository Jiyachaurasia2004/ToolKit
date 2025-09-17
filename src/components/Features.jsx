import feature1 from "../assets/feature-1.PNG"
import feature2 from "../assets/feature-2.PNG"
import feature3 from "../assets/feature-3.PNG"
import feature4 from "../assets/feature-4.PNG"
export const Features = () => {
  return (
   <section className="w-full py-[50px] flex items-center justify-center px-[20px] md:px-[200px]">
  <div className="container px-[50px] flex flex-wrap space-x-5 rounded-xl p-6 space-y-10">
    <div className="flex flex-wrap gap-5 justify-center items-center bg-orange-50">
      <div className="h-[250px] px-5 w-full md:w-[500px] bg-black rounded-2xl flex items-start justify-start">
        <div className="w-1/2 gap-5 flex flex-col justify-center pt-10">
          <h1 className="text-white text-[28px] md:text-[33px] font-semibold leading-tight">
            Our{" "}
            <span className="text-orange-300 font-[cursive]">
              Features
            </span>{" "}
            Special for You
          </h1>
          <button className="px-6 py-3 bg-orange-300 rounded-full font-medium w-max">
            See All Features
          </button>
        </div>
      </div>

    
      <div className="w-full sm:w-[220px] space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
        <img src={feature1} alt="Certificate Icon" className="w-[80px]" />
        <h2 className="font-semibold text-xl">Get Certificate</h2>
        <p className="text-[13px] text-gray-600">
          Add value to your resume with our certificates and improve your chances of landing your dream job.
        </p>
      </div>

      
      <div className="w-full sm:w-[220px] space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
        <img src={feature2} alt="Instructor Icon" className="w-[80px]" />
        <h2 className="font-semibold text-lg">Amazing Instructors</h2>
        <p className="text-[13px] text-gray-600">
          Our amazing instructors bring experience, knowledge, and a fun learning environment to the table.
        </p>
      </div>

     
      <div className="w-full sm:w-[220px] space-y-4 p-5 rounded-lg bg-white shadow-xl cursor-pointer">
        <img src={feature3} alt="Support Icon" className="w-[80px]" />
        <h2 className="font-semibold text-xl">Lifetime Support</h2>
        <p className="text-[13px] text-gray-600">
          Enjoy lifetime access to course materials and resources. You can also contact your instructors anytime!
        </p>
      </div>

      <div className="w-full sm:w-[220px] space-y-5 p-5 py-8 rounded-lg bg-white shadow-xl cursor-pointer">
        <img src={feature4} alt="Video Icon" className="w-[80px]" />
        <h2 className="font-semibold text-xl">Video Lessons</h2>
        <p className="text-[13px] text-gray-600">
          Access recorded video lessons from professional instructors to accelerate your learning.
        </p>
      </div>
    </div>
  </div>
</section>

  );
};
