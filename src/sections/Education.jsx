import { motion } from "framer-motion";

const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institute: "Dr. A. P. J. Abdul Kalam Technical University",
    duration: "2022 - 2026",
    desc: "Pursuing Bachelor of Technology in Computer Science and Engineering with 75%. Focused on software development, data structures, and full-stack technologies.",
  },
  {
    degree: "Class XII",
    institute: "Army Public School",
    duration: "2021",
    desc: "Completed higher secondary education with strong foundation in mathematics and science.",
  },
];

const Education = () => {
  return (
    <section id="education" className="mt-24 mb-20">
      
      {/* 🔥 Heading (UPDATED) */}
      <p className="text-xs tracking-widest text-blue-600 mb-2">
        MY EDUCATION
      </p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 inline-block"
      >
        Education
        <span className="block w-12 h-[3px] bg-blue-600 mt-2"></span>
      </motion.h2>

      {/* Cards */}
      <div className="flex flex-col gap-6">
        
        {education.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 to-transparent hover:from-blue-500 hover:to-blue-400 transition"
          >
            
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:bg-white transition">
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                
                {/* LEFT */}
                <div>
                  <h3 className="text-lg font-semibold">
                    {item.degree}
                  </h3>

                  <p className="text-blue-600 text-sm mt-1">
                    {item.institute}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="text-sm text-gray-500">
                  {item.duration}
                </div>

              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mt-4">
                {item.desc}
              </p>

              {/* Bottom line animation */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 group-hover:w-full transition-all duration-500" />
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Education;