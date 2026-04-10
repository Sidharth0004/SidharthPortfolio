
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom,
  Server,
  Database,
  Wind,
  GitBranch,
  Boxes,
} from "lucide-react";

const skillsData = [
  { name: "React", category: "frontend", icon: <Atom size={14} />, desc: "Built scalable UI using reusable components and hooks." },
  { name: "Next.js", category: "frontend", icon: <Atom size={14} />, desc: "Developed SSR and optimized React applications." },
  { name: "TypeScript", category: "frontend", icon: <Boxes size={14} />, desc: "Improved code reliability with static typing." },
  { name: "Tailwind", category: "frontend", icon: <Wind size={14} />, desc: "Created responsive modern UI." },

  { name: "Node.js", category: "backend", icon: <Server size={14} />, desc: "Developed backend APIs and server logic." },
  { name: "Express", category: "backend", icon: <GitBranch size={14} />, desc: "Built REST APIs and middleware services." },
  { name: "Java", category: "backend", icon: <Boxes size={14} />, desc: "Strong backend and OOP foundation." },
  { name: "Spring Boot", category: "backend", icon: <Server size={14} />, desc: "Built enterprise-grade backend services." },

  { name: "MongoDB", category: "database", icon: <Database size={14} />, desc: "Handled NoSQL databases for scalable apps." },
  { name: "PostgreSQL", category: "database", icon: <Database size={14} />, desc: "Managed relational databases." },

  { name: "Git", category: "tools", icon: <GitBranch size={14} />, desc: "Version control and collaboration." },
  { name: "GitHub", category: "tools", icon: <GitBranch size={14} />, desc: "Code hosting and project management." },
  { name: "Postman", category: "tools", icon: <Boxes size={14} />, desc: "API testing and development tool." },
  { name: "Stripe", category: "tools", icon: <Boxes size={14} />, desc: "Integrated payment systems." },
  { name: "Cloudinary", category: "tools", icon: <Boxes size={14} />, desc: "Managed media uploads and optimization." },
];

const Skills = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [activeSkill, setActiveSkill] = useState(null);
  const [filter, setFilter] = useState("all");
  const panelRef = useRef(null);

  const filteredSkills =
    filter === "all"
      ? skillsData
      : skillsData.filter((skill) => skill.category === filter);

  const radius = 120;
  const angleStep = (2 * Math.PI) / filteredSkills.length;

  const skills = filteredSkills.map((skill, i) => ({
    ...skill,
    x: radius * Math.cos(i * angleStep),
    y: radius * Math.sin(i * angleStep),
  }));

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setActiveSkill(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="mt-24">

      {/* Heading */}
      <p className="text-xs tracking-widest text-blue-600 mb-2">
        MY SKILLS
      </p>

      <h2 className="text-4xl font-bold mb-10 inline-block">
        Skills
        <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
      </h2>

      {/* Filters */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {["all", "frontend", "backend", "database", "tools"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1 rounded-full text-sm capitalize transition
              ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex justify-center">

        <div className="relative">

          {/* 🔥 BLUE FIRE EFFECT */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[320px] h-[320px] rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
            <div className="absolute w-[360px] h-[360px] rounded-full bg-blue-400/10 blur-3xl animate-[pulse_2s_infinite]"></div>
          </div>

          {/* 🔥 ROTATING RING */}
          <motion.div
            className="absolute inset-0 rounded-full border border-blue-400/20"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          />

          {/* MAIN CIRCLE */}
          <motion.div
            className="relative w-[340px] h-[340px] flex items-center justify-center"
            animate={{ rotate: isHovered ? 0 : 360 }}
            transition={{
              repeat: isHovered ? 0 : Infinity,
              duration: 30,
              ease: "linear",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >

            {/* Center */}
            <div
              onClick={() =>
                setActiveSkill({
                  name: "Full Stack",
                  desc: "Full Stack Developer focused on scalable applications.",
                })
              }
              className="cursor-pointer bg-white/70 backdrop-blur-md border border-gray-200 rounded-full w-24 h-24 flex items-center justify-center shadow-md z-10"
            >
              <span className="text-sm font-medium">Full Stack</span>
            </div>

            {/* Skills */}
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: skill.x, y: skill.y, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setActiveSkill(skill)}
                className="absolute group cursor-pointer"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 
                bg-black text-white text-xs px-2 py-1 rounded opacity-0 
                group-hover:opacity-100 transition whitespace-nowrap">
                  {skill.name}
                </div>

                <div className="flex items-center gap-1 px-3 py-1 rounded-full text-xs shadow-sm
                  bg-gray-100 text-gray-700 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition">
                  {skill.icon}
                  {skill.name}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-8 bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl p-5 shadow-md max-w-md mx-auto text-center"
          >
            <h3 className="font-semibold mb-2">{activeSkill.name}</h3>
            <p className="text-gray-600 text-sm">{activeSkill.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Skills;

// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Atom,
//   Server,
//   Database,
//   Wind,
//   GitBranch,
//   Boxes,
// } from "lucide-react";

// const skillsData = [
//   // Frontend
//   { name: "React", category: "frontend", icon: <Atom size={14} />, desc: "Built scalable UI using reusable components and hooks." },
//   { name: "Next.js", category: "frontend", icon: <Atom size={14} />, desc: "Developed SSR and optimized React applications." },
//   { name: "TypeScript", category: "frontend", icon: <Boxes size={14} />, desc: "Improved code reliability with static typing." },
//   { name: "Tailwind", category: "frontend", icon: <Wind size={14} />, desc: "Created responsive modern UI." },

//   // Backend
//   { name: "Node.js", category: "backend", icon: <Server size={14} />, desc: "Developed backend APIs and server logic." },
//   { name: "Express", category: "backend", icon: <GitBranch size={14} />, desc: "Built REST APIs and middleware services." },
//   { name: "Java", category: "backend", icon: <Boxes size={14} />, desc: "Strong backend and OOP foundation." },
//   { name: "Spring Boot", category: "backend", icon: <Server size={14} />, desc: "Built enterprise-grade backend services." },

//   // Database
//   { name: "MongoDB", category: "database", icon: <Database size={14} />, desc: "Handled NoSQL databases for scalable apps." },
//   { name: "PostgreSQL", category: "database", icon: <Database size={14} />, desc: "Managed relational databases." },

//   // Tools
//   { name: "Git", category: "tools", icon: <GitBranch size={14} />, desc: "Version control and collaboration." },
//   { name: "GitHub", category: "tools", icon: <GitBranch size={14} />, desc: "Code hosting and project management." },
//   { name: "Postman", category: "tools", icon: <Boxes size={14} />, desc: "API testing and development tool." },
//   { name: "Stripe", category: "tools", icon: <Boxes size={14} />, desc: "Integrated payment systems." },
//   { name: "Cloudinary", category: "tools", icon: <Boxes size={14} />, desc: "Managed media uploads and optimization." },
// ];

// const Skills = () => {
//   const [isHovered, setIsHovered] = useState(false);
//   const [activeSkill, setActiveSkill] = useState(null);
//   const [filter, setFilter] = useState("all");
//   const panelRef = useRef(null);

//   // Filter skills
//   const filteredSkills =
//     filter === "all"
//       ? skillsData
//       : skillsData.filter((skill) => skill.category === filter);

//   // Dynamic circle
//   const radius = 120;
//   const angleStep = (2 * Math.PI) / filteredSkills.length;

//   const skills = filteredSkills.map((skill, i) => ({
//     ...skill,
//     x: radius * Math.cos(i * angleStep),
//     y: radius * Math.sin(i * angleStep),
//   }));

//   // Close panel on outside click
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (panelRef.current && !panelRef.current.contains(e.target)) {
//         setActiveSkill(null);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <section className="mb-20">
      
//     {/* Heading */}
// <p className="text-xs tracking-widest text-blue-600 mb-2">
//   MY SKILLS
// </p>

// <h2 className="text-4xl font-bold mb-10 inline-block">
//   Skills
//   <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
// </h2>

//       {/* 🔥 Filters */}
//       <div className="flex justify-center gap-3 mb-8 flex-wrap">
//         {["all", "frontend", "backend", "database", "tools"].map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setFilter(cat)}
//             className={`px-4 py-1 rounded-full text-sm capitalize transition
//               ${
//                 filter === cat
//                   ? "bg-blue-600 text-white"
//                   : "bg-gray-100 text-gray-600 hover:bg-gray-200"
//               }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       <div className="flex justify-center">
        
//         <motion.div
//           className="relative w-[340px] h-[340px] flex items-center justify-center"
//           animate={{ rotate: isHovered ? 0 : 360 }}
//           transition={{
//             repeat: isHovered ? 0 : Infinity,
//             duration: 30,
//             ease: "linear",
//           }}
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//         >
          
//           {/* Center */}
//           <div
//             onClick={() =>
//               setActiveSkill({
//                 name: "Full Stack",
//                 desc: "Full Stack Developer focused on scalable applications.",
//               })
//             }
//             className="cursor-pointer bg-white/70 backdrop-blur-md border border-gray-200 rounded-full w-24 h-24 flex items-center justify-center shadow-md z-10"
//           >
//             <span className="text-sm font-medium">Full Stack</span>
//           </div>

//           {/* Skills */}
//           {skills.map((skill, i) => (
//             <motion.div
//               key={i}
//               initial={{ x: 0, y: 0, opacity: 0 }}
//               animate={{ x: skill.x, y: skill.y, opacity: 1 }}
//               transition={{ delay: i * 0.05 }}
//               whileHover={{ scale: 1.2 }}
//               onClick={() => setActiveSkill(skill)}
//               className="absolute group cursor-pointer"
//             >
//               <div className="absolute -top-8 left-1/2 -translate-x-1/2 
//               bg-black text-white text-xs px-2 py-1 rounded opacity-0 
//               group-hover:opacity-100 transition whitespace-nowrap">
//                 {skill.name}
//               </div>

//               <div className="flex items-center gap-1 px-3 py-1 rounded-full text-xs shadow-sm
//                 bg-gray-100 text-gray-700 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition">
//                 {skill.icon}
//                 {skill.name}
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>

//       {/* Detail Panel */}
//       <AnimatePresence>
//         {activeSkill && (
//           <motion.div
//             ref={panelRef}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 20 }}
//             className="mt-8 bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl p-5 shadow-md max-w-md mx-auto text-center"
//           >
//             <h3 className="font-semibold mb-2">{activeSkill.name}</h3>
//             <p className="text-gray-600 text-sm">{activeSkill.desc}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>

//     </section>
//   );
// };

// export default Skills;
