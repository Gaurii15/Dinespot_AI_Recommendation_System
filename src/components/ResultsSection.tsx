import { Frown, Sparkles, WifiOff } from "lucide-react";
import RestaurantCard, { type Restaurant } from "./RestaurantCard";

interface ResultsSectionProps {
  restaurants: Restaurant[];
  isLoading: boolean;
  hasSearched: boolean;
  error?: string | null;
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
}

const SkeletonCard = () => (
  <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden animate-pulse">
    <div className="h-40 bg-muted" />
    <div className="p-5">
      <div className="h-5 bg-muted rounded w-2/3 mb-3" />
      <div className="flex gap-3 mb-4">
        <div className="h-4 bg-muted rounded w-24" />
        <div className="h-4 bg-muted rounded w-20" />
      </div>
      <div className="flex gap-1.5">
        <div className="h-6 bg-muted rounded-full w-16" />
        <div className="h-6 bg-muted rounded-full w-20" />
      </div>
    </div>
  </div>
);

const ResultsSection = ({ restaurants, isLoading, hasSearched, error, isFavorite, onToggleFavorite }: ResultsSectionProps) => {
  if (!hasSearched && !isLoading) return null;

  return (
    <section className="px-4 max-w-6xl mx-auto py-16">
      <div className="flex items-center gap-2 mb-8">
        <Sparkles className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Top Picks For You</h2>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!isLoading && error && (
        <div className="flex flex-col items-center justify-center py-16 opacity-0 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
            <WifiOff className="w-10 h-10 text-destructive" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Server not reachable</h3>
          <p className="text-muted-foreground text-sm">Please check your connection and try again</p>
        </div>
      )}

      {!isLoading && !error && hasSearched && restaurants.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 opacity-0 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
            <Frown className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">No restaurants found</h3>
          <p className="text-muted-foreground text-sm">Try adjusting your filters for more results</p>
        </div>
      )}

      {!isLoading && !error && restaurants.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {restaurants.map((restaurant, i) => (
            <div
              key={restaurant.restaurant_name + i}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <RestaurantCard
                restaurant={restaurant}
                isFavorite={isFavorite(restaurant.restaurant_name)}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ResultsSection;
