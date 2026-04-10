const Sidebar = () => {
  return (
    <div className="hidden lg:block w-full max-w-sm sticky top-6">

      {/* 🔷 HEADER */}
      <div className="flex items-center justify-between mb-4 px-2">
        <h2 className="text-lg font-semibold tracking-tight">
          Sidharth
        </h2>

        <div className="flex gap-3">
          <a
            href="https://github.com/Sidharth0004"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md hover:bg-gray-100 transition"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              className="w-4 h-4"
              alt="GitHub"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/sidharth-kumar-yadav-797358292/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md hover:bg-gray-100 transition"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
              className="w-4 h-4"
              alt="LinkedIn"
            />
          </a>

          <a
            href="https://x.com/SidYadav004"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md hover:bg-gray-100 transition"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/x.svg"
              className="w-4 h-4"
              alt="Twitter/X"
            />
          </a>
        </div>
      </div>

      {/* 🔷 SCROLLABLE CONTENT */}
      <div className="max-h-[90vh] overflow-y-scroll pr-2 space-y-6 hide-scrollbar">

        {/* PROFILE */}
        <div className="rounded-3xl p-[1px] bg-gradient-to-br from-blue-500/20 to-transparent">
          <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-3xl p-4 shadow-sm">
            <img
              src="/Sid.png"
              alt="profile"
              className="w-full h-52 object-cover rounded-xl"
            />

            <div className="text-center mt-4">
              <h3 className="font-semibold text-lg">
                Sidharth Kumar Yadav
              </h3>
              <p className="text-sm text-gray-500">
                Full Stack Developer
              </p>
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
          <h3 className="text-xs tracking-widest text-blue-600 mb-2">
            ABOUT
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            I build scalable web apps using React, Node.js & TypeScript.
            Focused on performance, clean UI, and real-world solutions.
          </p>
        </div>

        {/* PROJECT */}
        <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
          <h3 className="text-xs tracking-widest text-blue-600 mb-3">
            FEATURED PROJECT
          </h3>

          <div className="bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-xl p-4 relative overflow-hidden">
            <p className="text-xs text-blue-100 mb-1">
              React • Node • MongoDB
            </p>

            <h4 className="font-semibold mb-1">
              AI-For-All
            </h4>

            <p className="text-xs text-blue-100">
              Gamified ML learning platform for students.
            </p>

            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
          </div>
        </div>

        {/* SKILLS */}
        <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
          <h3 className="text-xs tracking-widest text-blue-600 mb-3">
            SKILLS
          </h3>

          <div className="flex flex-wrap gap-2">
            {[
              "React",
              "Node.js",
              "TypeScript",
              "MongoDB",
              "PostgreSQL",
              "Docker",
            ].map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* CONNECT */}
        <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm">
          <h3 className="text-xs tracking-widest text-blue-600 mb-3">
            CONNECT
          </h3>

          <div className="flex gap-3">
            <a
              href="https://github.com/Sidharth0004"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-gray-100 hover:bg-blue-50 transition"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                className="w-4 h-4"
                alt="GitHub"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/sidharth-kumar-yadav-797358292/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-gray-100 hover:bg-blue-50 transition"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                className="w-4 h-4"
                alt="LinkedIn"
              />
            </a>
          </div>
        </div>

        {/* RESUME */}
        <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm">
          <a
            href="/Sidharth_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition"
          >
            Download Resume
          </a>
        </div>

      </div>
    </div>
  );
};

export default Sidebar;


// const Sidebar = () => {
//   return (
//     <div className="hidden lg:block sticky top-6 h-fit">
      
//       <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-md space-y-6">
        
//         {/* Profile */}
//         <div className="flex flex-col items-center text-center">
//           <img
//             src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400"
//             alt="profile"
//             className="w-24 h-24 rounded-xl object-cover mb-3"
//           />
//           <h3 className="font-semibold">Sidharth</h3>
//           <p className="text-sm text-gray-500">Full Stack Developer</p>
//         </div>

//         {/* About */}
//         <div>
//           <h4 className="font-medium mb-1">About</h4>
//           <p className="text-sm text-gray-600">
//             Building scalable web apps with React, Node.js & TypeScript.
//           </p>
//         </div>

//         {/* Skills */}
//         <div>
//           <h4 className="font-medium mb-2">Skills</h4>
//           <div className="flex flex-wrap gap-2">
//             {["React", "Node.js", "TS", "MongoDB"].map((skill, i) => (
//               <span
//                 key={i}
//                 className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Resume */}
//         <div>
//           <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
//             Download Resume
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// // TODO:
// // - Add social icons (GitHub, LinkedIn)
// // - Add active section highlight (scroll tracking)
// // - Replace image with real profile