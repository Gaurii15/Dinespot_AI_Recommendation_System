import { Search, MapPin, Utensils, DollarSign } from "lucide-react";

interface SearchSectionProps {
  onSearch: (cuisine: string, budget: string, location: string) => void;
  cuisine: string;
  setCuisine: (v: string) => void;
  budget: string;
  setBudget: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
  isLoading: boolean;
}

const SearchSection = ({
  onSearch,
  cuisine,
  setCuisine,
  budget,
  setBudget,
  location,
  setLocation,
  isLoading,
}: SearchSectionProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(cuisine, budget, location);
  };

  return (
    <section id="search" className="relative -mt-12 z-20 px-4 max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="glass-strong rounded-2xl shadow-glass p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Cuisine */}
          <div className="relative group">
            <Utensils className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              placeholder="e.g. South Indian, Cafe"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted/60 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            />
          </div>

          {/* Budget */}
          <div className="relative group">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted/60 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all appearance-none cursor-pointer"
            >
              <option value="">Budget</option>
              <option value="low">Low (₹200-₹500)</option>
              <option value="medium">Medium (₹500-₹1000)</option>
              <option value="high">High (₹1000+)</option>
            </select>
          </div>

          {/* Location */}
          <div className="relative group">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. BTM, Koramangala"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted/60 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center gap-2 gradient-primary text-primary-foreground font-semibold py-3 px-6 rounded-xl hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60"
          >
            <Search className="w-4 h-4" />
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default SearchSection;
