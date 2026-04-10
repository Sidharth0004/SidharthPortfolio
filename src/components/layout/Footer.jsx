import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500"
    >
      
      {/* LEFT */}
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="font-medium text-gray-700">
          Sidharth Kumar Yadav
        </span>
      </p>

      {/* RIGHT - SOCIALS */}
      <div className="flex items-center gap-4">
        
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
            className="w-5 h-5 opacity-70 hover:opacity-100"
          />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
            className="w-5 h-5 opacity-70 hover:opacity-100"
          />
        </a>

      </div>

    </motion.footer>
  );
};

export default Footer;