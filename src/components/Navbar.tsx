import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const Navbar = () => {
  const { isDark, toggle } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong dark:glass-dark">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold gradient-text hover:opacity-80 transition-opacity">
          DineSpot 🍽️
        </Link>
        <div className="flex items-center gap-5">
          <Link to="/" className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors">
            Home
          </Link>
          <Link to="/explore" className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors">
            Explore
          </Link>
          <button
            onClick={toggle}
            className="p-2 rounded-xl bg-muted/60 hover:bg-muted text-foreground transition-all duration-300 hover:scale-110"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
