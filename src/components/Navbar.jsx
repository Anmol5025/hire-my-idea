import { ChevronDown, ChevronUp, ArrowRight, Menu, Milk, Wheat, ListChecks, Beaker } from 'lucide-react';
import { useState } from 'react';

const OliveLogo = () => (
  <svg width="28" height="32" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
    <path d="M11.5 5.5C11.5 5.5 8.5 0 14 0C14 0 15.5 4 11.5 5.5Z" fill="#8cb03e"/>
    <rect x="2" y="5" width="20" height="21" rx="10" fill="#a4c64b"/>
    <circle cx="8.5" cy="13" r="1.5" fill="#2d3a17"/>
    <circle cx="15.5" cy="13" r="1.5" fill="#2d3a17"/>
    <path d="M9.5 17Q12 19.5 14.5 17" stroke="#2d3a17" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <nav className="w-full px-6 py-5 md:px-12 lg:px-[120px] flex items-center justify-between z-50 relative bg-white">
      {/* Logo Container - Takes up equal space as Right Actions to center the links */}
      <div className="flex-1 flex justify-start">
        <div className="flex items-center gap-[1px] font-bold text-2xl cursor-pointer">
          <OliveLogo />
          <span className="tracking-tighter text-[26px] font-extrabold text-[#a4c64b] mt-1">live</span>
        </div>
      </div>

      {/* Desktop Links - Perfectly Centered */}
      <div className="hidden lg:flex items-center justify-center gap-[32px] text-[15px] font-medium text-gray-700 shrink-0">
        <a href="#" className="hover:text-black transition-colors">Olive Health</a>
        
        {/* Solutions Link & Dropdown Container */}
        <div 
          className="relative"
          onMouseEnter={() => setActiveDropdown('solutions')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <a href="#" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors ${activeDropdown === 'solutions' ? 'bg-gray-100 text-black' : 'hover:text-black'}`}>
            Solutions 
            {activeDropdown === 'solutions' ? (
              <ChevronUp size={14} className="text-gray-500 mt-0.5 stroke-[3]" />
            ) : (
              <ChevronDown size={14} className="text-gray-400 mt-0.5 stroke-[3]" />
            )}
          </a>

          {/* Solutions Dropdown Menu */}
          {activeDropdown === 'solutions' && (
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 pt-4 w-[850px] cursor-default">
              <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 p-6 flex gap-8">
                
                {/* Column 1 */}
                <div className="flex-1 flex flex-col gap-6">
                  <div className="flex gap-4 group cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                      <span className="text-xl">🍯</span>
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-gray-900 mb-1 group-hover:text-[#a4c64b] transition-colors">Allergy Scanning</h4>
                      <p className="text-[13px] text-gray-500 leading-[1.6]">Scan groceries and even bottled water to reveal hidden ingredients</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                      <span className="text-xl">🥛</span>
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-gray-900 mb-1 group-hover:text-[#a4c64b] transition-colors">Dairy and Lactose Scanning</h4>
                      <p className="text-[13px] text-gray-500 leading-[1.6]">Detect common dairy-derived ingredients like casein, whey, lactose, and more</p>
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="flex-1 flex flex-col gap-6">
                  <div className="flex gap-4 group cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                      <span className="text-xl">🌾</span>
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-gray-900 mb-1 group-hover:text-[#a4c64b] transition-colors">Gluten Free Scanning</h4>
                      <p className="text-[13px] text-gray-500 leading-[1.6]">Wheat, barley, rye, or their derivatives, the scanner flags any gluten-containing ingredients</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-lime-50 flex items-center justify-center shrink-0 text-lime-500">
                      <ListChecks size={20} />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-gray-900 mb-1 group-hover:text-[#a4c64b] transition-colors">Ingredient Checking</h4>
                      <p className="text-[13px] text-gray-500 leading-[1.6]">Decode complex ingredient labels in seconds, with easy-to understand alerts.</p>
                    </div>
                  </div>
                </div>

                {/* Column 3 - Featured Image */}
                <div className="w-[240px] shrink-0 relative rounded-xl overflow-hidden group cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600&h=600" alt="Field" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <p className="text-white text-[13px] font-bold leading-tight">Modern-Day Miracle in Salinas, California</p>
                    <ArrowRight size={16} className="text-white shrink-0 ml-2" />
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>

        <a href="#" className="hover:text-black transition-colors">Features</a>
        <a href="#" className="hover:text-black transition-colors">Pricing</a>
        
        {/* Blog Link & Dropdown Container */}
        <div 
          className="relative"
          onMouseEnter={() => setActiveDropdown('blog')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <a href="#" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors ${activeDropdown === 'blog' ? 'bg-gray-100 text-black' : 'hover:text-black'}`}>
            Blog 
            {activeDropdown === 'blog' ? (
              <ChevronUp size={14} className="text-gray-500 mt-0.5 stroke-[3]" />
            ) : (
              <ChevronDown size={14} className="text-gray-400 mt-0.5 stroke-[3]" />
            )}
          </a>

          {/* Blog Dropdown Menu */}
          {activeDropdown === 'blog' && (
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 pt-4 w-[760px] cursor-default">
              <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 p-6 flex gap-6">
                
                {/* Column 1 */}
                <div className="flex-1 flex gap-4 group cursor-pointer">
                  <div className="w-[100px] h-[100px] shrink-0 rounded-xl overflow-hidden shadow-sm">
                     <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=300&h=300" alt="Field" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col">
                     <h4 className="text-[13px] font-bold text-gray-900 mb-1.5 leading-[1.3] group-hover:text-[#a4c64b] transition-colors">Modern-Day Miracle in Salinas, California</h4>
                     <p className="text-[12px] text-gray-500 leading-[1.6]">One author's journey from faith based organic advocacy to witnessing a...</p>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="flex-1 flex gap-4 group cursor-pointer">
                  <div className="w-[100px] h-[100px] shrink-0 rounded-xl overflow-hidden shadow-sm">
                     <img src="https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=300&h=300" alt="Eggs" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col">
                     <h4 className="text-[13px] font-bold text-gray-900 mb-1.5 leading-[1.3] group-hover:text-[#a4c64b] transition-colors">We Bought Eggs From Every Store... What We Discovered About 'Pasture-Free,' 'Free-Range,' and 'Cage-Free' Will SHOCK You!</h4>
                     <p className="text-[12px] text-gray-500 leading-[1.6]">Not all eggs are created equal. We decoded the confusing labels on egg...</p>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>

        <a href="#" className="hover:text-black transition-colors">Restaurants</a>
        
        {/* Food Link & Dropdown Container */}
        <div 
          className="relative"
          onMouseEnter={() => setActiveDropdown('food')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <a href="#" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors ${activeDropdown === 'food' ? 'bg-gray-100 text-black' : 'hover:text-black'}`}>
            Food 
            {activeDropdown === 'food' ? (
              <ChevronUp size={14} className="text-gray-500 mt-0.5 stroke-[3]" />
            ) : (
              <ChevronDown size={14} className="text-gray-400 mt-0.5 stroke-[3]" />
            )}
          </a>

          {/* Food Dropdown Menu */}
          {activeDropdown === 'food' && (
            <div className="absolute top-[100%] right-[-40px] pt-4 w-[500px] cursor-default z-50">
              <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 p-7">
                <div className="grid grid-cols-2 gap-x-4 gap-y-7">
                  
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🥣</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Breakfast Cereals</span>
                  </div>

                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🥫</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Sauces And Condiments</span>
                  </div>

                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🍿</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Snacks Salty</span>
                  </div>

                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🍪</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Snacks Sweet</span>
                  </div>

                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🍦</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Ice Cream And Frozen Dairy</span>
                  </div>

                  <div className="flex items-center gap-3 group cursor-pointer">
                    <span className="text-[22px] drop-shadow-sm group-hover:scale-110 transition-transform">🍼</span>
                    <span className="text-[13px] font-bold text-gray-900 group-hover:text-[#a4c64b] transition-colors">Baby And Infant Food</span>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Actions Container - Takes up equal space as Logo to center the links */}
      <div className="flex-1 flex justify-end">
        <div className="hidden lg:flex items-center gap-[28px]">
          <a href="#" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">Sign in</a>
          <button className="bg-[#1f2814] text-white px-5 py-[10px] rounded-full text-[15px] font-semibold flex items-center gap-2 hover:bg-black transition-colors shadow-sm tracking-wide">
            Get Olive <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="lg:hidden text-gray-800" onClick={() => setIsOpen(!isOpen)}>
        <Menu size={24} />
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md py-4 px-6 flex flex-col gap-4 lg:hidden border-t z-50">
          <a href="#" className="font-medium text-gray-800">Olive Health</a>
          <a href="#" className="font-medium text-gray-800">Solutions</a>
          <a href="#" className="font-medium text-gray-800">Features</a>
          <a href="#" className="font-medium text-gray-800">Pricing</a>
          <a href="#" className="font-medium text-gray-800">Blog</a>
          <a href="#" className="font-medium text-gray-800">Restaurants</a>
          <a href="#" className="font-medium text-gray-800">Food</a>
          <hr className="my-2 border-gray-100" />
          <a href="#" className="font-medium text-gray-800">Sign in</a>
          <button className="bg-[#1f2814] text-white px-5 py-[10px] rounded-full text-[15px] font-semibold flex items-center justify-center gap-2 tracking-wide">
            Get Olive <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
