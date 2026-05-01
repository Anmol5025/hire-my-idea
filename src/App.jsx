import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { useEffect, useState } from 'react';

function App() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const viewportHeight = window.innerHeight;
      // Natural height of our perfect layout is approx 950px
      const targetHeight = 950;
      if (viewportHeight < targetHeight) {
        setScale(viewportHeight / targetHeight);
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="h-screen w-screen bg-white font-sans text-gray-900 overflow-hidden flex justify-center items-start selection:bg-[#82a034] selection:text-white">
      <div 
        className="w-full origin-top flex flex-col"
        style={{ height: '950px', transform: `scale(${scale})` }}
      >
        <Navbar />
        <main className="flex-1 w-full h-full relative flex flex-col">
          <Hero />
        </main>
      </div>
    </div>
  );
}

export default App;
