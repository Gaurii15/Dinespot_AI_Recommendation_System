import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import SearchSection from "@/components/SearchSection";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";
import type { Restaurant } from "@/components/RestaurantCard";

const API_URL = "https://0114-61-95-201-110.ngrok-free.app/recommend";

const Explore = () => {
  const [cuisine, setCuisine] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(async (c: string, b: string, l: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (c) params.set("cuisine", c);
      if (b) params.set("budget", b.charAt(0).toUpperCase() + b.slice(1));
      if (l) params.set("area", l.toLowerCase());

      console.log("Requesting URL:", `${API_URL}?${params.toString()}`);
      const res = await fetch(`${API_URL}?${params.toString()}`, {
        headers: { "ngrok-skip-browser-warning": "true" },
      });
      const data = await res.json();
      console.log("API response:", data);
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("API error:", err);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-8">
        <div className="text-center mb-8 px-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-2 opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
            Find Your Perfect Restaurant
          </h1>
          <p className="text-muted-foreground text-lg opacity-0 animate-fade-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            Search by cuisine, budget, and location
          </p>
        </div>
        <SearchSection
          onSearch={handleSearch}
          cuisine={cuisine}
          setCuisine={setCuisine}
          budget={budget}
          setBudget={setBudget}
          location={location}
          setLocation={setLocation}
          isLoading={isLoading}
        />
        <ResultsSection
          restaurants={results}
          isLoading={isLoading}
          hasSearched={hasSearched}
        />
      </main>
      <Footer />
    </div>
  );
};

export default Explore;
