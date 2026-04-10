import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section className="mt-24">
      
      {/* 🔥 Top Label */}
      <p className="text-xs tracking-widest text-blue-600 mb-2">
        MY JOURNEY
      </p>

      {/* 🔥 Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-10 relative inline-block"
      >
        Experience
        <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
      </motion.h2>

      {/* 🔵 MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl p-[1px] bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600"
      >
        
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-gray-200 relative overflow-hidden hover:border-blue-300 transition">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            
            <div>
              <h3 className="text-xl font-semibold">
                Software Developer Intern
              </h3>

              <p className="text-blue-600 mt-1">
                Emigro Consulting & IT · Qatar
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                2025 - Present
              </span>

              <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                Current
              </span>
            </div>
          </div>

          {/* 🔥 Description */}
          <p className="text-gray-600 mt-5 leading-relaxed">
            Working as a Full Stack Developer Intern at Emigro Consulting & IT,
            contributing to the development of scalable ERP systems and real-world
            business applications. Built responsive user interfaces using React
            and TypeScript, while developing secure and efficient backend APIs
            with Node.js. Focused on improving application performance, user
            experience, and system reliability in production-level environments.
          </p>

          {/* 🔥 Achievements */}
          <ul className="mt-5 space-y-2 text-sm text-gray-600">
            <li>🚀 Developed and contributed to multiple ERP modules used in real-world workflows</li>
            <li>⚡ Optimized frontend performance and improved UI responsiveness</li>
            <li>🔐 Implemented authentication systems and secure REST APIs</li>
            <li>📊 Built interactive dashboards with real-time data handling</li>
            <li>🛠 Worked across full-stack features from UI to backend integration</li>
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-6">
            {["React", "TypeScript", "Node.js", "PostgreSQL"].map((tech) => (
              <span
                key={tech}
                className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Glow */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-200/40 rounded-full blur-2xl" />
        </div>

      </motion.div>
    </section>
  );
};

export default Experience;

// TODO:
// - Add measurable impact (e.g., % performance improvement)
// - Add company logo
// - Add timeline UI (vertical line for multiple experiences)
// - Add animation stagger for multiple cards
// TODO:
// - Add measurable impact (e.g., % performance improvement)
// - Add company logo
// - Add link to project/demo if allowed
// - Add second experience card (future scaling)

// import { motion } from "framer-motion";

// const Experience = () => {
//   return (
//     <section className="mt-24">
      
//       {/* Heading */}
//       <motion.h2
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.5 }}
//         className="text-2xl font-semibold mb-10"
//       >
//         Experience
//       </motion.h2>

//       {/* 🔵 MAIN CARD */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//         className="relative rounded-3xl p-[1px] bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600"
//       >
        
//         <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-gray-200 relative overflow-hidden hover:border-blue-300 transition">
          
//           {/* Header */}
//           <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            
//             {/* LEFT */}
//             <div>
//               <h3 className="text-xl font-semibold">
//                 Software Developer Intern
//               </h3>

//               <p className="text-blue-600 mt-1">
//                 Emigro Consulting & IT · Qatar
//               </p>
//             </div>

//             {/* RIGHT */}
//             <div className="flex items-center gap-3">
//               <span className="text-sm text-gray-500">
//                 2025 - Present
//               </span>

//               <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
//                 Current
//               </span>
//             </div>
//           </div>

//           {/* Description */}
//           <p className="text-gray-600 mt-5 leading-relaxed">
//             Working on real-world full-stack applications, contributing to scalable systems using modern technologies. 
//             Focused on building clean UI, backend APIs, and improving performance of production-level applications.
//           </p>

//           {/* Achievements */}
//           <ul className="mt-5 space-y-2 text-sm text-gray-600">
//             <li>🚀 Built and contributed to ERP system modules</li>
//             <li>⚡ Improved UI performance and responsiveness</li>
//             <li>🔐 Implemented authentication and secure APIs</li>
//             <li>📊 Developed dashboards with real-time data</li>
//           </ul>

//           {/* Tech Stack */}
//           <div className="flex flex-wrap gap-2 mt-6">
//             {["React", "TypeScript", "Node.js", "PostgreSQL"].map((tech) => (
//               <span
//                 key={tech}
//                 className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
//               >
//                 {tech}
//               </span>
//             ))}
//           </div>

//           {/* Glow */}
//           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-200/40 rounded-full blur-2xl" />
//         </div>

//       </motion.div>
//     </section>
//   );
// };

// export default Experience;