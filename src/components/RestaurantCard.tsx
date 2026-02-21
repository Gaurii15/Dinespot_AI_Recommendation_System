import { Star, MapPin, IndianRupee } from "lucide-react";

export interface Restaurant {
  restaurant_name: string;
  "rate_(out_of_5)": number;
  "avg_cost_(two_people)": number;
  area: string;
  cuisines_type: string | string[];
}

const RestaurantCard = ({ restaurant }: { restaurant: Restaurant }) => {
  return (
    <div className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover border border-border/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold text-card-foreground leading-tight pr-2">
          {restaurant.restaurant_name}
        </h3>
        <span className="flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-lg gradient-primary text-primary-foreground text-xs font-bold">
          <Star className="w-3 h-3 fill-current" />
          {restaurant["rate_(out_of_5)"]}
        </span>
      </div>

      {/* Info */}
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

      {/* Cuisines */}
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
  );
};

export default RestaurantCard;
