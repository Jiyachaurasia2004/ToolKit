import logo2 from "../assets/logo2.PNG";

export const Footer = () => {
  return (
    <section>
      <div className="bg-orange-100 flex flex-col justify-center items-center px-4 sm:px-10 md:px-20 lg:px-40  pt-16 gap-6">
        <div className="absolute top-0 left-0 w-24 h-24 bg-[#fcd38d] rounded-full opacity-50 blur-2xl -z-10" />
  <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#fcd38d] rounded-full opacity-50 blur-2xl -z-10" />


  <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-semibold text-black leading-tight">
    Try Learning Free <br />
    on <span className="bg-orange-300 text-black px-4 py-1 rounded-full italic font-medium inline-block mt-2">
      Mobile App
    </span>
  </h2>

 
  <div className="mt-6 flex flex-wrap justify-center gap-4">
    <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
        alt="Google Play"
        className="w-[160px] h-auto"
      />
    </a>
    <a href="https://apple.com/app-store" target="_blank" rel="noopener noreferrer">
      <img
        src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
        alt="App Store"
        className="w-[160px] h-auto"
      />
    </a>
  </div>

        <div className="w-full bg-[#1f1d1d] rounded-t-[30px] pt-5 mt-10">
          <div className="flex flex-col md:flex-row px-6 py-10 gap-8">
          
            <div className="md:w-1/2 space-y-4 flex flex-col items-start">
              <img src={logo2} alt="Logo" width={120} />
              <p className="text-gray-400 text-sm">
                Speed up the skill acquisition process by finding unlimited
                courses that match your niche.
              </p>
            </div>

           
            <div className="md:w-1/2 flex flex-col sm:flex-row justify-between gap-6">
            <div className="sm:flex gap-10">
              <div className="space-y-3">
                <h1 className="font-semibold text-white text-md">Company</h1>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Press Kit</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h1 className="font-semibold text-white text-md">Resource</h1>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Blog</li>
                  <li>Help Center</li>
                  <li>UX Resource Guide</li>
                </ul>
              </div>
              </div>
              <div className="space-y-3">
                <h1 className="font-semibold text-white text-md">Product</h1>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Pricing</li>
                  <li>Enterprise</li>
                  <li>Integrate</li>
                </ul>
              </div>
            </div>
          </div>

         
          <div className="flex flex-col sm:flex-row justify-between items-center px-6 py-6  gap-2 sm:gap-0">
            <div className="text-gray-400 text-sm">
              Musemind 2022 | All rights reserved
            </div>
            <div className="text-gray-400 text-sm">Terms & Privacy Policy</div>
          </div>
        </div>
      </div>
    </section>
  );
};
