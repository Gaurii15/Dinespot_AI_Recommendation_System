const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <span className="text-xl font-extrabold gradient-text">DineSpot 🍽️</span>
      <span className="text-xs text-muted-foreground hidden sm:block">AI-Powered Recommendations</span>
    </div>
  </nav>
);

export default Navbar;
