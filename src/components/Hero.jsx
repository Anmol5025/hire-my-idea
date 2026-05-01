import { ArrowRight } from 'lucide-react';
import PhoneMockup from './PhoneMockup';

const AppleIcon = () => (
  <svg viewBox="0 0 384 512" width="16" height="16" fill="currentColor">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const AvatarPlaceholder = ({ className, img }) => (
  <div className={`w-7 h-7 rounded-full border-[1.5px] border-white overflow-hidden bg-gray-200 ${className}`}>
     <img src={img} alt="User avatar" className="w-full h-full object-cover" />
  </div>
);

const Hero = () => {
  return (
    <section className="w-full h-full pt-8 md:pt-12 px-6 md:px-12 flex flex-col items-center text-center overflow-hidden relative">
      
      {/* Trust Badge */}
      <div className="flex items-center gap-2 mb-6">
        <div className="flex -space-x-[10px]">
          <AvatarPlaceholder img="https://i.pravatar.cc/100?img=1" className="z-40" />
          <AvatarPlaceholder img="https://i.pravatar.cc/100?img=12" className="z-30" />
          <AvatarPlaceholder img="https://i.pravatar.cc/100?img=5" className="z-20" />
          <AvatarPlaceholder img="https://i.pravatar.cc/100?img=9" className="z-10" />
          <div className="w-7 h-7 rounded-full border-[1.5px] border-white flex items-center justify-center bg-gray-100 text-[9px] font-bold text-gray-500 z-0">
            5k+
          </div>
        </div>
        <span className="text-[12px] font-medium text-gray-500">
          Trusted by thousands of healthy families
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="text-[42px] md:text-[56px] lg:text-[70px] font-bold text-[#1e2311] leading-[1.05] tracking-tight max-w-[900px] mx-auto mb-5">
        The Safest Way to <br className="hidden md:block" /> Shop for Groceries
      </h1>

      {/* Subtext */}
      <p className="text-[14px] md:text-[15px] text-gray-500 max-w-[620px] mx-auto mb-8 leading-[1.5]">
        Use the Olive Food Scanner App to Instantly Eliminate <br className="hidden md:block" />
        Harmful Ingredients from Your Family's Diet and Get <br className="hidden md:block" />
        Expert-Backed Food Insights
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8 relative z-30">
        <button className="w-full sm:w-auto bg-[#1e2311] text-[#e8f0d1] px-6 py-3 rounded-full text-[14px] font-semibold flex items-center justify-center gap-[10px] hover:bg-black transition-colors">
          <AppleIcon />
          Download for iOS
        </button>
        <button className="w-full sm:w-auto bg-transparent text-[#1e2311] text-[14px] font-bold flex items-center justify-center gap-2 hover:opacity-70 transition-opacity">
          Join the Olive Community <ArrowRight size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* App Mockup Showcase area */}
      <div className="relative w-full max-w-[1000px] mx-auto flex-1 flex justify-center items-start mt-0 overflow-hidden">
         {/* Background Faded Mockups (Simulating Carousel) */}
         <div className="absolute top-[60px] left-[15%] w-[70px] h-[70px] bg-white border border-gray-100 rounded-[16px] opacity-40 hidden md:block shadow-sm"></div>
         <div className="absolute top-[60px] right-[15%] w-[70px] h-[70px] bg-white border border-gray-100 rounded-[16px] opacity-40 hidden md:block shadow-sm"></div>
         
         <div className="relative z-20 h-full">
            <PhoneMockup />
         </div>
      </div>
    </section>
  );
};

export default Hero;
