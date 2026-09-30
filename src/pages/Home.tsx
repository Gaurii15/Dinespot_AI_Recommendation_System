import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, Zap, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroFood from "@/assets/hero-food.jpg";

const features = [
  {
    icon: SlidersHorizontal,
    title: "Smart Filters",
    description: "Filter by cuisine, budget, and location to find exactly what you're craving.",
  },
  {
    icon: Search,
    title: "Personalized Results",
    description: "AI-powered recommendations tailored to your unique taste preferences.",
  },
  {
    icon: Zap,
    title: "Fast Search",
    description: "Get instant results from thousands of restaurants in seconds.",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroFood}
              alt="Delicious food spread"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 gradient-hero opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
          </div>

          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              <span className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium text-primary-foreground mb-6">
                🍽️ AI-Powered Recommendations
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary-foreground mb-6 opacity-0 animate-fade-in italic"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards", fontFamily: "'Georgia', serif" }}
            >
              Find the Perfect
              <br />
              Restaurant Near You
            </h1>

            <p
              className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl mx-auto mb-10 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
            >
              Discover the best restaurants based on your taste, budget, and location
            </p>

            <div
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
            >
              <button
                onClick={() => navigate("/explore")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full gradient-primary font-bold text-primary-foreground text-lg hover:opacity-90 hover:scale-105 active:scale-[0.98] transition-all duration-300 shadow-lg"
              >
                Explore Restaurants
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 max-w-5xl mx-auto py-24">
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
            >
              Why DineSpot?
            </h2>
            <p
              className="text-muted-foreground text-lg max-w-lg mx-auto opacity-0 animate-fade-in"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              Smart technology meets great food
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover border border-border/50 p-8 text-center transition-all duration-300 hover:-translate-y-1 opacity-0 animate-fade-in"
                style={{ animationDelay: `${0.3 + i * 0.15}s`, animationFillMode: "forwards" }}
              >
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
