import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const socials = [
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    link: "https://github.com/Sidharth0004",
  },
  {
    name: "LinkedIn",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
    link: "https://www.linkedin.com/in/sidharth-kumar-yadav-797358292/",
  },
  {
    name: "LeetCode",
    icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg",
    link: "https://leetcode.com/u/Sidharth004/", 
  },
];

const Contact = () => {
  return (
    <section id="contact" className="mt-24 relative overflow-hidden">
      
      {/* 🔵 Grid Background */}
      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 relative z-10"
      >
        <p className="text-xs tracking-widest text-blue-600 mb-2">
          LET’S CONNECT
        </p>

        <h2 className="text-4xl font-bold">
          GET IN <span className="text-blue-600">TOUCH</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 relative z-10">
        
        {/* LEFT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border border-gray-200 rounded-2xl p-6 bg-white/70 backdrop-blur-md shadow-sm hover:shadow-md transition"
        >
          <p className="text-blue-600 text-xs mb-6">
            ● AVAILABLE FOR WORK
          </p>

          <div className="space-y-6">
            
            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">LOCATION</p>
                <p className="font-medium">Greater Noida, IN</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">PHONE</p>
                <a
                  href="tel:+918318160411"
                  className="font-medium hover:text-blue-600 transition"
                >
                  +91 8318160411
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">EMAIL</p>
                <a
                  href="mailto:sidharth004yadav@gmail.com"
                  className="font-medium hover:text-blue-600 transition"
                >
                  sidharth004yadav@gmail.com
                </a>
              </div>
            </div>

          </div>
        </motion.div>

        {/* RIGHT PANEL */}
        <div className="grid grid-cols-2 gap-4">
          
          {socials.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center bg-white/70 backdrop-blur-md hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-blue-300 transition group"
            >
              <img
                src={item.icon}
                alt={item.name}
                className="w-6 h-6 mb-2 opacity-80 group-hover:scale-110 transition"
              />
              <p className="text-sm font-medium text-gray-700">
                {item.name}
              </p>
            </motion.a>
          ))}

          {/* 🔥 FULL WIDTH STATUS */}
          <div className="col-span-2 border border-gray-200 rounded-xl p-4 text-sm text-gray-500 bg-white/70 backdrop-blur-md text-center">
            🚀 OPEN TO WORK — REMOTE / HYBRID
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;