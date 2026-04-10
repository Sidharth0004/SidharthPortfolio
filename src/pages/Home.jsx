import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Education from "@/sections/Education";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Sidebar from "@/sections/Sidebar";
import Skills from "@/sections/Skills";
import TerminalStats from "@/sections/TerminalStats";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center p-2 md:p-2">
      
      {/* MAIN CONTAINER */}
      <div className="w-full max-w-[1600px] bg-white/60 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-10">
        
        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[2.2fr_0.8fr] gap-4">
          
          {/* LEFT SECTION */}
          <div className="w-full">
            <Navbar />
            <Hero />
            <TerminalStats />
            <About />
            <Education/>
            <Skills />
            <Experience/>
            <Projects /> 
            <Contact/>
          </div>

          {/* RIGHT SIDEBAR (hidden on small screens) */}
          <div className="hidden lg:flex justify-end">
            <div className="sticky top-24 w-full max-w-[300px]">
              <Sidebar />
            </div>
          </div>

        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
// TODO:
// - Add Projects section inside left column
// - Add scroll-based active link highlight
// - Optimize spacing for mobile

{/* <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center items-center p-1 md:p-2">
  
  <div className="w-full max-w-[1500px] bg-white/60 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-12">
    
    <Navbar />
    <Hero />
    <TerminalStats />
    <About />
    <Skills/>
    <Footer />

  </div>
</div> */}