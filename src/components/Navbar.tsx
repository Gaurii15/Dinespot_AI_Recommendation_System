import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <Link to="/" className="text-xl font-extrabold gradient-text hover:opacity-80 transition-opacity">
        Food Finder AI 🍽️
      </Link>
      <Link
        to="/explore"
        className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors"
      >
        Explore
      </Link>
    </div>
  </nav>
);

export default Navbar;
