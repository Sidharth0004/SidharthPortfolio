const TerminalStats = () => {
  return (
    <div className="mb-16">
      
      <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl shadow-md p-6 font-mono">
        
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          <span className="ml-3 text-sm text-gray-500">sidharth@portfolio:~</span>
        </div>

        {/* Terminal Content */}
        <div className="space-y-2 text-gray-700">
          
          <p>
            <span className="text-blue-600">$</span> stats --hours
          </p>
          <p className="ml-4">500+ hours of coding</p>

          <p>
            <span className="text-blue-600">$</span> stats --projects
          </p>
          <p className="ml-4">3+ real-world projects</p>

          <p>
            <span className="text-blue-600">$</span> stats --focus
          </p>
          <p className="ml-4">Full Stack Development & Scalable Systems</p>

        </div>
      </div>
    </div>
  );
};

export default TerminalStats;

// TODO:
// - Add typing animation later (optional)
// - Replace stats with real numbers if updated