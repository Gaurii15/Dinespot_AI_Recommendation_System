import { Star, MapPin, IndianRupee, Heart } from "lucide-react";

export interface Restaurant {
  restaurant_name: string;
  "rate_(out_of_5)": number;
  "avg_cost_(two_people)": number;
  area: string;
  cuisines_type: string | string[];
}

interface Props {
  restaurant: Restaurant;
  isFavorite: boolean;
  onToggleFavorite: (name: string) => void;
}

const FOOD_IMAGES = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1432139509613-5c4255a1d359?w=400&h=250&fit=crop",
];

function getImageForName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return FOOD_IMAGES[Math.abs(hash) % FOOD_IMAGES.length];
}

const RestaurantCard = ({ restaurant, isFavorite, onToggleFavorite }: Props) => {
  return (
    <div className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover border border-border/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={getImageForName(restaurant.restaurant_name)}
          alt={restaurant.restaurant_name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(restaurant.restaurant_name);
          }}
          className="absolute top-3 right-3 p-2 rounded-full glass hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              isFavorite ? "fill-destructive text-destructive" : "text-foreground/70"
            }`}
          />
        </button>
        <span className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-lg gradient-primary text-primary-foreground text-xs font-bold">
          <Star className="w-3 h-3 fill-current" />
          {restaurant["rate_(out_of_5)"]}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-card-foreground leading-tight mb-3">
          {restaurant.restaurant_name}
        </h3>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5" />
            ₹{restaurant["avg_cost_(two_people)"]} for two
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {restaurant.area}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Array.isArray(restaurant.cuisines_type)
            ? restaurant.cuisines_type
            : restaurant.cuisines_type.split(",")
          ).map((cuisine) => (
            <span
              key={String(cuisine).trim()}
              className="px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium"
            >
              {String(cuisine).trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
