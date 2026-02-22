import { Heart } from "lucide-react";
import RestaurantCard, { type Restaurant } from "./RestaurantCard";

interface FavoritesSectionProps {
  restaurants: Restaurant[];
  favoriteNames: string[];
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
}

const FavoritesSection = ({ restaurants, favoriteNames, isFavorite, onToggleFavorite }: FavoritesSectionProps) => {
  const favoriteRestaurants = restaurants.filter((r) =>
    favoriteNames.includes(r.restaurant_name)
  );

  if (favoriteRestaurants.length === 0) return null;

  return (
    <section className="px-4 max-w-6xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-8">
        <Heart className="w-5 h-5 text-destructive fill-destructive" />
        <h2 className="text-2xl font-bold text-foreground">Your Favorites</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {favoriteRestaurants.map((restaurant, i) => (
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
    </section>
  );
};

export default FavoritesSection;
