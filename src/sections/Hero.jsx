import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center mb-20">
      
      {/* LEFT */}
      <div>
        <p className="text-gray-500 mb-2">
          I build scalable digital experiences.
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Build. Scale. <br />
          <span className="text-blue-600">Deliver.</span>
        </h1>

        {/* Type Animation */}
        <div className="text-lg font-medium text-gray-700 mb-4">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              1500,
              "React Developer",
              1500,
              "Node.js Backend Developer",
              1500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="text-gray-600 mb-6 max-w-md">
          I'm{" "}
          <span className="text-blue-600 font-semibold">
            Sidharth Kumar Yadav
          </span>
          , a Full Stack Developer specializing in building modern web
          applications using React, Node.js & TypeScript.
        </p>

        <div className="flex gap-4 flex-wrap">
          
          {/* View Projects */}
          <a
            href="#projects"
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-md"
          >
            View Projects
          </a>

          {/* View Resume */}
          <a
            href="/Sidharth_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-100 px-6 py-3 rounded-full hover:bg-gray-200 transition"
          >
            View Resume
          </a>

          {/* Download Resume */}
        

        </div>
      </div>

      {/* RIGHT */}
      <div className="flex justify-center relative">
        
        {/* Glow */}
        <div className="absolute w-72 h-72 bg-blue-100 rounded-full blur-3xl"></div>

        {/* Profile Image */}
        <img
          src="/Sid.png"
          alt="profile"
          className="w-64 h-64 object-cover rounded-2xl shadow-lg relative z-10"
        />

        {/* Decorative Dots */}
        <div className="absolute top-4 right-4 grid grid-cols-3 gap-1 opacity-40">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-gray-400 rounded-full"></div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;

// TODO:
// - Replace image with your real photo
// - Add icons to buttons
// - Add hover animation (scale + glow)
// - Add floating animation to image

// import { TypeAnimation } from "react-type-animation";

// const Hero = () => {
//   return (
//     <section className="grid md:grid-cols-2 gap-10 items-center mb-20">
      
//       {/* LEFT */}
//       <div>
//         <p className="text-gray-500 mb-2">
//           I build scalable digital experiences.
//         </p>

//         <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
//           Build. Scale. <br />
//           <span className="text-blue-600">Deliver.</span>
//         </h1>

//         {/* 🔥 Type Animation */}
//         <div className="text-lg font-medium text-gray-700 mb-4">
//           <TypeAnimation
//             sequence={[
//               "Full Stack Developer",
//               1500,
//               "React Developer",
//               1500,
//               "Node.js Backend Developer",
//               1500,
//             ]}
//             speed={50}
//             repeat={Infinity}
//           />
//         </div>

//         <p className="text-gray-600 mb-6 max-w-md">
//           I'm{" "}
//           <span className="text-blue-600 font-semibold">
//             Sidharth Kumar Yadav
//           </span>
//           , a Full Stack Developer specializing in building modern web
//           applications using React, Node.js & TypeScript.
//         </p>

//         <div className="flex gap-4">
          
//           {/* 🔥 Linked to Projects */}
//           <a
//             href="#projects"
//             className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-md"
//           >
//             View Projects
//           </a>

//           <button className="bg-gray-100 px-6 py-3 rounded-full hover:bg-gray-200 transition">
//             Download Resume
//           </button>
//         </div>
//       </div>

//       {/* RIGHT */}
//       <div className="flex justify-center relative">
        
//         <div className="absolute w-72 h-72 bg-blue-100 rounded-full blur-3xl"></div>

//         <img
//           src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop"
//           alt="profile"
//           className="w-64 h-64 object-cover rounded-2xl shadow-lg relative z-10"
//         />

//         <div className="absolute top-4 right-4 grid grid-cols-3 gap-1 opacity-40">
//           {Array.from({ length: 9 }).map((_, i) => (
//             <div key={i} className="w-2 h-2 bg-gray-400 rounded-full"></div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// // TODO:
// // - Replace image with your real photo
// // - Add resume download link
// // - Add animation on image (hover tilt or float)
