import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import SearchSection from "@/components/SearchSection";
import ResultsSection from "@/components/ResultsSection";
import FavoritesSection from "@/components/FavoritesSection";
import Footer from "@/components/Footer";
import { useFavorites } from "@/hooks/use-favorites";
import type { Restaurant } from "@/components/RestaurantCard";

const API_URL = "https://0114-61-95-201-110.ngrok-free.app/recommend";

const Explore = () => {
  const [cuisine, setCuisine] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState("");
  const [results, setResults] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const handleSearch = useCallback(async (c: string, b: string, l: string, r: string) => {
    setIsLoading(true);
    setHasSearched(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (c) params.set("cuisine", c);
      if (b) params.set("budget", b.charAt(0).toUpperCase() + b.slice(1));
      if (l) params.set("area", l.toLowerCase());
      if (r) params.set("rating", r);

      const url = `${API_URL}?${params.toString()}`;
      console.log("Requesting URL:", url);
      const res = await fetch(url, {
        headers: { "ngrok-skip-browser-warning": "true" },
      });
      const data = await res.json();
      console.log("API response:", data);
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("API error:", err);
      setError("Server not reachable");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />
      <main className="pt-24 pb-8">
        <div className="text-center mb-12 px-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3 opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
            Find Your Perfect Restaurant
          </h1>
          <p className="text-muted-foreground text-lg opacity-0 animate-fade-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            Search by cuisine, budget, location & rating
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
          rating={rating}
          setRating={setRating}
          isLoading={isLoading}
        />
        <ResultsSection
          restaurants={results}
          isLoading={isLoading}
          hasSearched={hasSearched}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
        <FavoritesSection
          restaurants={results}
          favoriteNames={favorites}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      </main>
      <Footer />
    </div>
  );
};

export default Explore;
