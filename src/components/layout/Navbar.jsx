const Navbar = () => {
  return (
    <nav className="flex justify-between items-center mb-10">
      <h1 className="text-lg font-semibold">Sidharth</h1>

      <div className="space-x-6 text-sm">
        <a href="#about" className="hover:text-blue-600">About</a>
        <a href="#projects" className="hover:text-blue-600">Work</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;

// TODO:
// - Add active link highlight
// - Add mobile menu