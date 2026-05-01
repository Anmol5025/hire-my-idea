import { Heart, Share, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const PhoneMockup = () => {
  return (
    <div className="relative mx-auto w-[320px] md:w-[360px] h-full min-h-[500px] bg-white rounded-t-[50px] border-[10px] border-b-0 border-[#f4f4f4] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
      {/* Dynamic Island / Notch Area */}
      <div className="absolute top-2 inset-x-0 h-6 flex justify-center z-20">
        <div className="w-[110px] h-7 bg-black rounded-[20px]"></div>
      </div>

      {/* App Content */}
      <div className="flex-1 overflow-hidden bg-white pt-12 pb-4 relative z-10 flex flex-col">
        {/* Product Image Area */}
        <div className="px-5 mb-3 flex-shrink-0">
          <div className="w-full h-[160px] bg-white flex items-center justify-center relative">
             {/* Simulated Crackers Box */}
             <div className="w-[140px] h-[110px] bg-white rounded-xl flex items-center justify-center overflow-hidden relative shadow-sm">
                 <img src="https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=300&h=300" className="object-cover w-full h-full rounded-xl" alt="Crackers" />
                 <div className="absolute inset-0 border-[3px] border-white rounded-xl"></div>
             </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="px-5 flex flex-col flex-1">
          <h2 className="text-[20px] font-bold text-gray-900 leading-[1.15] mb-1">
            Fig and Olive Crackers, Fig and Olive
          </h2>
          <p className="text-[13px] text-gray-500 font-medium mb-4">Lesley Stowe</p>

          {/* Score & Actions */}
          <div className="flex items-center justify-between mb-4 pb-4">
            <div className="flex items-center gap-2">
              {/* Score Gauge */}
              <div className="relative w-9 h-9 flex items-center justify-center">
                {/* Background Track */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f4f4f4" strokeWidth="4" />
                  {/* Progress Track (46%) */}
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e95e50" strokeWidth="4" strokeDasharray="46, 100" />
                </svg>
                {/* Dot indicator */}
                <div className="absolute w-1.5 h-1.5 bg-[#e95e50] rounded-full border border-white" style={{ top: '8%', right: '12%' }}></div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-[14px] text-gray-900 leading-tight">46/100</span>
                <span className="text-[11px] text-[#e95e50] font-bold tracking-wide">Avoid</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors border border-gray-100 rounded-full bg-white shadow-sm">
                <Heart size={14} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors border border-gray-100 rounded-full bg-white shadow-sm">
                <Share size={14} />
              </button>
            </div>
          </div>

          {/* Oliver Says Card */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#fdfcf9] rounded-[20px] p-4 border border-[#f0eee6] shadow-[0_4px_12px_rgba(0,0,0,0.02)] relative flex-1 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-[6px] mb-2">
                 <svg width="18" height="20" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M11.5 5.5C11.5 5.5 8.5 0 14 0C14 0 15.5 4 11.5 5.5Z" fill="#8cb03e"/>
                   <rect x="2" y="5" width="20" height="21" rx="10" fill="#a4c64b"/>
                   <circle cx="8.5" cy="13" r="1.5" fill="#2d3a17"/>
                   <circle cx="15.5" cy="13" r="1.5" fill="#2d3a17"/>
                   <path d="M9.5 17Q12 19.5 14.5 17" stroke="#2d3a17" strokeWidth="1.5" strokeLinecap="round"/>
                 </svg>
                 <span className="font-extrabold text-[#4a5c2f] text-[13px]">Oliver Says:</span>
              </div>
              <p className="text-[12px] leading-[1.5] text-gray-600 mb-2 font-medium line-clamp-4">
                "This product's low score mainly comes from the processed sugars, like honey and brown sugar, which can impact your family's health when consumed frequently, especially for kids who are still developing. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully."
              </p>
            </div>
            <button className="w-full flex items-center justify-between text-[12px] font-bold text-gray-900 pt-2 border-t border-gray-100 mt-auto">
              <span>Breakdown</span>
              <ChevronRight size={14} className="text-gray-400" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
