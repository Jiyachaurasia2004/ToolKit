import { Nav } from "./Nav";
import hero from "../assets/hero.png";
import { About } from "./About";
import { Features } from "./Features";
import smrrt from "../assets/amzing.PNG";
import { Footer } from "./Footer";
import { Course } from "./Course";
import { Blogs } from "./Blogs";

export const Home = () => {
 
  return (
    <>
      <section
        className="w-full min-h-screen bg-no-repeat bg-cover bg-center text-black"
        style={{
          backgroundImage: `url(${hero})`,
        }}
      >
        <Nav />
        <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row gap-8 justify-between items-center h-full py-10 md:py-0">
          <div className="w-full md:w-1/2 text-center md:text-left font-semibold text-[32px] sm:text-[45px] px-10 md:text-[65px] leading-tight">
            Improve your{" "}
            <span className="px-4 rounded-full bg-black text-orange-300 italic font-medium">
              Skills
            </span>{" "}
            Faster
          </div>

          <div className="w-full md:w-1/2 pt-5 px-7 md:pt-0 space-y-5 text-base sm:text-lg text-center md:text-left">
            <p className="text-gray-900">
              Speed up the skill acquisition process by finding unlimited
              courses that match your niche. Learn faster, better, and smarter
              with tailored learning paths.
            </p>
            <button className="px-6 py-3 border-2 border-black rounded-full font-semibold w-full sm:w-auto">
              Enroll Now
            </button>
          </div>
        </div>
      </section>

      <section className="">
        <div className="w-full rounded-lg mt-10 px-4 py-8 bg-white grid grid-cols-2 md:grid-cols-4 text-black gap-4 text-center">
          {[
            { number: "4.5", label: "80K Reviews" },
            { number: "30M", label: "Enrollment" },
            { number: "2M+", label: "Learner" },
            { number: "1K+", label: "Popular Course" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`h-full flex flex-col items-center justify-center border-gray-300 ${
                idx !== 3 ? "border-r-2" : ""
              }`}
            >
              <h1 className="text-3xl md:text-4xl font-bold">{stat.number}</h1>
              <p className="text-[13px] text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <About />
      <Features />
      <Course />
      <Blogs />
      <section className="relative flex flex-col items-center py-10 px-4">
        <div className="absolute top-1/2 left-0 w-full h-1/2 bg-orange-100 -z-10" />

        <div className="w-full max-w-4xl bg-[#f3c060] rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 w-full h-56 md:h-auto">
            <img
              src={smrrt}
              alt="Smart Start"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:w-1/2 w-full flex flex-col justify-center p-6 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl font-semibold text-black">
              Get Ready to Started
            </h1>
            <p className="text-sm text-gray-900 font-semibold mt-3">
              After a good dinner, one can forgive anybody, even one's own
              relations.
            </p>
            <button className="mt-5 px-5 py-3 rounded-full bg-black text-orange-200 text-sm w-full sm:w-fit mx-auto md:mx-0">
              Order Now
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
