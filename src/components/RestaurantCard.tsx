import { Star, MapPin, IndianRupee } from "lucide-react";

export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  costForTwo: number;
  area: string;
  cuisines: string[];
}

const RestaurantCard = ({ restaurant }: { restaurant: Restaurant }) => {
  return (
    <div className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover border border-border/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold text-card-foreground leading-tight pr-2">
          {restaurant.name}
        </h3>
        <span className="flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-lg gradient-primary text-primary-foreground text-xs font-bold">
          <Star className="w-3 h-3 fill-current" />
          {restaurant.rating}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <IndianRupee className="w-3.5 h-3.5" />
          ₹{restaurant.costForTwo} for two
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" />
          {restaurant.area}
        </span>
      </div>

      {/* Cuisines */}
      <div className="flex flex-wrap gap-1.5">
        {restaurant.cuisines.map((cuisine) => (
          <span
            key={cuisine}
            className="px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium"
          >
            {cuisine}
          </span>
        ))}
      </div>
    </div>
  );
};

export default RestaurantCard;
