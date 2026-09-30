import heroFood from "@/assets/hero-food.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroFood}
          alt="Gourmet food spread"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 gradient-hero opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium text-primary-foreground mb-6">
            🍽️ AI-Powered Recommendations
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary-foreground mb-6 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Find Your
          <br />
          Perfect Meal
        </h1>

        <p
          className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl mx-auto mb-8 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.35s" }}
        >
          Personalized restaurant recommendations based on your taste, budget, and location
        </p>

        <div
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#search"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass font-semibold text-primary-foreground hover:bg-primary-foreground/20 transition-all duration-300 hover:scale-105"
          >
            Start Exploring
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5">
              <path d="M8 3L8 13M8 13L13 8M8 13L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
