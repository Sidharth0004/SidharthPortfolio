const About = () => {
  return (
    <section id="about" className="mb-24">
      
      {/* Top Label */}
      <p className="text-xs tracking-widest text-red-500 mb-2">
        GET TO KNOW ME
      </p>

      {/* Heading */}
      <h2 className="text-4xl font-bold mb-10 relative inline-block">
        About Me
        <span className="block w-12 h-[3px] bg-pink-500 mt-2"></span>
      </h2>

      {/* Main Layout */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        
        {/* LEFT CONTENT */}
        <div className="text-gray-600 space-y-6 leading-relaxed">
          
          <p>
            I’m a Full Stack Developer with a strong focus on building scalable
            and user-friendly web applications. I primarily work with React,
            Node.js, and TypeScript, and have hands-on experience developing
            real-world systems such as ERP platforms, dashboards, and
            data-driven applications.
          </p>

          <p>
            My work revolves around creating clean, efficient solutions while
            maintaining a strong emphasis on user experience and performance.
            I enjoy solving complex problems and turning ideas into reliable,
            production-ready applications.
          </p>

          <p>
            Beyond development, I’m continuously learning and improving my skills
            by working on new projects and exploring modern technologies. I’m
            passionate about building impactful products and growing as a developer
            in real-world environments.
          </p>

        </div>

        {/* RIGHT CARD */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm text-center">
          
          {/* Avatar */}
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold mb-4">
            SK
          </div>

          {/* Name */}
          <h3 className="text-xl font-semibold mb-1">
            Sidharth Kumar Yadav
          </h3>

          {/* Role */}
          <p className="text-gray-500 text-sm mb-3">
            Full Stack Developer • React • Node.js
          </p>

          {/* Tag */}
          <p className="text-blue-600 text-sm">
            @developer
          </p>

        </div>

      </div>
    </section>
  );
};

export default About;

// TODO:
// - Replace initials with profile image
// - Add social links inside card
// - Add hover glow effect to card
// - Add animation (fade-in left/right)

// TODO:
// - Replace SKY with your profile image
// - Add social icons (GitHub, LinkedIn)
// - Add animation (slide-in left/right using framer-motion)
// - Add hover scale effect to card

// const About = () => {
//   return (
//     <section id="about" className="mb-16">
      
//       <h2 className="text-3xl font-semibold mb-4">About Me</h2>

//       <p className="text-gray-600 mb-6">
//         I am a full stack developer focused on building scalable and
//         user-friendly applications. I have worked on real-world projects
//         including ERP systems, dashboards, and finance visualizers.
//       </p>

//       {/* Stats */}
//       <div className="grid md:grid-cols-3 gap-4">
        
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="text-xl font-bold">3+</h3>
//           <p className="text-sm text-gray-500">Projects</p>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="text-xl font-bold">React</h3>
//           <p className="text-sm text-gray-500">Frontend Expertise</p>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="text-xl font-bold">Node.js</h3>
//           <p className="text-sm text-gray-500">Backend Development</p>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default About;

// TODO:
// - Replace with real metrics (GitHub repos, users, etc.)
// - Add icons for each card