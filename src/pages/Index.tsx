import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchSection from "@/components/SearchSection";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";
import { searchRestaurants } from "@/data/restaurants";
import type { Restaurant } from "@/components/RestaurantCard";

const Index = () => {
  const [cuisine, setCuisine] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback((c: string, b: string, l: string) => {
    setIsLoading(true);
    setHasSearched(true);
    // Simulate API delay
    setTimeout(() => {
      setResults(searchRestaurants(c, b, l));
      setIsLoading(false);
    }, 800);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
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

export default Index;
