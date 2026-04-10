import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI-For-All",
    desc: "A gamified learning platform that teaches students (Grade 5–10) basic machine learning concepts through interactive games and activities.",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    img: "/AiForAll.png",
    live: "https://ai-for-all-jayadhi-team102-1.onrender.com/",
    github: "https://github.com/Sourav2629/Ai-for-All-Jayadhi-Team102",
  },
  {
    title: "Go-Cart",
    desc: "Modern e-commerce platform with product browsing, cart system, and secure Stripe payments.",
    tech: ["React", "Node.js", "Stripe", "MongoDB"],
    img: "/GoCart.png",
    live: "https://go-cart-lac.vercel.app/",
    github: "https://github.com/Sidharth0004/Go-Cart",
  },
  {
    title: "Email Writer AI",
desc: "AI-powered email writer integrated with Gmail that generates smart, context-aware replies instantly, helping users save time and improve communication.",
tech: ["React", "Spring Boot", "Gemini API", "Gmail API"],
    img: "/EmailAi.png",
    live: "https://github.com/Sidharth0004/Email-writter",
    github: "https://github.com/Sidharth0004/Email-writter",
  },
];

const Projects = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="mt-24">

      {/* Heading */}
      <p className="text-xs tracking-widest text-blue-600 mb-2">
        MY WORK
      </p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-12 inline-block"
      >
        Projects
        <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
      </motion.h2>

      {/* 🔥 FEATURED PROJECT */}
      <div className="mb-12 relative rounded-3xl p-[1px] bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600">
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-gray-200 flex flex-col md:flex-row gap-6 items-center">

          <img
            src={projects[0].img}
            alt={projects[0].title}
            className="w-full md:w-1/2 rounded-xl shadow-md object-cover"
          />

          <div className="flex-1">
            <h3 className="text-2xl font-semibold mb-2">
              {projects[0].title}
            </h3>

            <p className="text-gray-600 mb-4">
              {projects[0].desc}
            </p>

            <div className="flex gap-2 flex-wrap mb-4">
              {projects[0].tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={projects[0].live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 flex items-center gap-1"
              >
                Live <ExternalLink size={14} />
              </a>

              <a
                href={projects[0].github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 DESKTOP INTERACTIVE CARDS */}
      <div className="hidden lg:flex gap-4">
        {projects.slice(1).map((project, index) => {
          const isActive = active === index;

          return (
            <motion.div
              key={index}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
              animate={{
                flex: isActive ? 2 : 1,
                scale: isActive ? 1 : 0.95,
              }}
              transition={{ type: "spring", stiffness: 120 }}
              className="relative rounded-3xl cursor-pointer overflow-hidden"
            >
              <div
                className={`h-full p-6 transition ${
                  isActive
                    ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white"
                    : "bg-white/70 backdrop-blur-md border border-gray-200"
                }`}
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className={`absolute right-0 bottom-0 transition ${
                    isActive
                      ? "w-[200px] opacity-70"
                      : "w-[120px] opacity-40"
                  }`}
                />

                <div className="relative z-10">
                  <h3 className="text-lg font-semibold">
                    {project.title}
                  </h3>

                  <p
                    className={`text-sm mt-2 ${
                      isActive ? "text-blue-100" : "text-gray-600"
                    }`}
                  >
                    {project.desc}
                  </p>

                  <div className="flex gap-2 mt-3 flex-wrap">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs px-2 py-1 rounded-full ${
                          isActive ? "bg-white/20" : "bg-gray-200"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-4">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-sm flex items-center gap-1 ${
                        isActive ? "text-white" : "text-blue-600"
                      }`}
                    >
                      Live <ExternalLink size={14} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-500"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 🔥 MOBILE / TABLET VIEW */}
      <div className="flex flex-col gap-6 lg:hidden">
        {projects.slice(1).map((project, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-5 shadow-sm"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />

            <h3 className="text-lg font-semibold mb-2">
              {project.title}
            </h3>

            <p className="text-gray-600 text-sm mb-3">
              {project.desc}
            </p>

            <div className="flex gap-2 flex-wrap mb-3">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 text-sm flex items-center gap-1"
              >
                Live <ExternalLink size={14} />
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 text-sm"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;


// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import { ExternalLink } from "lucide-react";

// const projects = [
//   {
//     title: "AI-For-All",
//     desc: "A gamified learning platform that teaches students (Grade 5–10) basic machine learning concepts through interactive games and activities.",
//     tech: ["React", "Node.js", "MongoDB", "JWT"],
//     img: "https://source.unsplash.com/800x500/?kids,learning,technology",
//   },
//   {
//     title: "Go-Cart",
//     desc: "Modern e-commerce platform with product browsing, cart system, and secure Stripe payments.",
//     tech: ["React", "Node.js", "Stripe", "MongoDB"],
//     img: "https://source.unsplash.com/800x500/?ecommerce,shopping,ui",
//   },
//   {
//     title: "Email Writer AI",
//     desc: "AI tool that generates professional emails instantly based on user input and context.",
//     tech: ["React", "OpenAI API", "Node.js"],
//     img: "https://source.unsplash.com/800x500/?workspace,laptop,writing",
//   },
// ];

// const Projects = () => {
//   const [active, setActive] = useState(0);
//   const [locked, setLocked] = useState(false);

//   useEffect(() => {
//     if (locked) return;

//     const interval = setInterval(() => {
//       setActive((prev) => (prev + 1) % projects.length); // ✅ FIXED
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [locked]);

//   return (
//     <section id="projects" className="mt-24">

//       {/* Heading */}
//       <p className="text-xs tracking-widest text-blue-600 mb-2">
//         MY WORK
//       </p>

//       <motion.h2
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         className="text-4xl font-bold mb-12 inline-block"
//       >
//         Projects
//         <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
//       </motion.h2>

//       {/* 🔥 FEATURED PROJECT */}
//       <div className="mb-12 relative rounded-3xl p-[1px] bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600">
//         <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-gray-200 hover:border-blue-300 transition flex flex-col md:flex-row gap-6 items-center">

//           <img
//             src={projects[0].img}
//             alt={projects[0].title}
//             className="w-full md:w-1/2 rounded-xl shadow-md object-cover"
//           />

//           <div className="flex-1">
//             <h3 className="text-2xl font-semibold mb-2">
//               {projects[0].title}
//             </h3>

//             <p className="text-gray-600 mb-4">
//               {projects[0].desc}
//             </p>

//             <div className="flex gap-2 flex-wrap mb-4">
//               {projects[0].tech.map((tech) => (
//                 <span
//                   key={tech}
//                   className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
//                 >
//                   {tech}
//                 </span>
//               ))}
//             </div>

//             <div className="flex gap-4">
//               <button className="text-blue-600 flex items-center gap-1">
//                 Live <ExternalLink size={14} />
//               </button>
//               <button className="text-gray-600">GitHub</button>
//             </div>
//           </div>

//           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-200/40 rounded-full blur-2xl" />
//         </div>
//       </div>

//       {/* 🔥 INTERACTIVE CARDS */}
//       <div className="hidden lg:flex gap-4">
//         {projects.slice(1).map((project, index) => {
//           const isActive = active === index;

//           return (
//             <motion.div
//               key={index}
//               onMouseEnter={() => {
//                 setLocked(true);     // ✅ STOP animation
//                 setActive(index);    // focus hovered
//               }}
//               onMouseLeave={() => {
//                 setLocked(false);    // ✅ RESUME animation
//               }}
//               onClick={() => {
//                 setLocked(true);     // ✅ OPTIONAL: lock permanently on click
//               }}
//               animate={{
//                 flex: isActive ? 2 : 1,
//                 scale: isActive ? 1 : 0.95,
//               }}
//               transition={{ type: "spring", stiffness: 120 }}
//               className="relative rounded-3xl cursor-pointer overflow-hidden"
//             >
//               <div
//                 className={`h-full p-6 transition ${
//                   isActive
//                     ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white"
//                     : "bg-white/70 backdrop-blur-md border border-gray-200"
//                 }`}
//               >
//                 <img
//                   src={project.img}
//                   alt={project.title}
//                   className={`absolute right-0 bottom-0 transition ${
//                     isActive
//                       ? "w-[200px] opacity-70"
//                       : "w-[120px] opacity-40"
//                   }`}
//                 />

//                 <div className="relative z-10">
//                   <h3 className="text-lg font-semibold">
//                     {project.title}
//                   </h3>

//                   <p
//                     className={`text-sm mt-2 ${
//                       isActive ? "text-blue-100" : "text-gray-600"
//                     }`}
//                   >
//                     {project.desc}
//                   </p>

//                   <div className="flex gap-2 mt-3 flex-wrap">
//                     {project.tech.map((tech) => (
//                       <span
//                         key={tech}
//                         className={`text-xs px-2 py-1 rounded-full ${
//                           isActive ? "bg-white/20" : "bg-gray-200"
//                         }`}
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="flex gap-3 mt-4">
//                     <button
//                       className={`text-sm flex items-center gap-1 ${
//                         isActive ? "text-white" : "text-blue-600"
//                       }`}
//                     >
//                       Live <ExternalLink size={14} />
//                     </button>

//                     <button className="text-sm text-gray-500">
//                       GitHub
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

//     </section>
//   );
// };

// export default Projects;
