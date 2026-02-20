import type { Restaurant } from "@/components/RestaurantCard";

export const mockRestaurants: Restaurant[] = [
  { id: 1, name: "Vidyarthi Bhavan", rating: 4.6, costForTwo: 250, area: "Basavanagudi", cuisines: ["South Indian", "Breakfast"] },
  { id: 2, name: "Truffles", rating: 4.4, costForTwo: 700, area: "Koramangala", cuisines: ["Burgers", "American", "Cafe"] },
  { id: 3, name: "Meghana Foods", rating: 4.5, costForTwo: 600, area: "Koramangala", cuisines: ["Biryani", "Andhra"] },
  { id: 4, name: "CTR (Shri Sagar)", rating: 4.5, costForTwo: 200, area: "Malleshwaram", cuisines: ["South Indian", "Street Food"] },
  { id: 5, name: "The Permit Room", rating: 4.3, costForTwo: 1200, area: "Indiranagar", cuisines: ["Modern Indian", "Bar"] },
  { id: 6, name: "Toit Brewpub", rating: 4.4, costForTwo: 1500, area: "Indiranagar", cuisines: ["Craft Beer", "Pizza", "Bar Food"] },
  { id: 7, name: "Corner House", rating: 4.3, costForTwo: 300, area: "Multiple", cuisines: ["Desserts", "Ice Cream"] },
  { id: 8, name: "Brahmin's Coffee Bar", rating: 4.5, costForTwo: 150, area: "Shankarapuram", cuisines: ["South Indian", "Idli"] },
  { id: 9, name: "Empire Restaurant", rating: 4.1, costForTwo: 500, area: "Multiple", cuisines: ["Biryani", "Kebab", "North Indian"] },
  { id: 10, name: "Mavalli Tiffin Rooms (MTR)", rating: 4.6, costForTwo: 400, area: "Lalbagh Road", cuisines: ["South Indian", "Thali"] },
  { id: 11, name: "Nagarjuna", rating: 4.4, costForTwo: 600, area: "BTM Layout", cuisines: ["Andhra", "Biryani", "Spicy"] },
  { id: 12, name: "Cafe Azzure", rating: 4.2, costForTwo: 800, area: "BTM Layout", cuisines: ["Cafe", "Continental", "Italian"] },
];

export function searchRestaurants(cuisine: string, budget: string, location: string): Restaurant[] {
  return mockRestaurants.filter((r) => {
    const matchCuisine = !cuisine || r.cuisines.some((c) => c.toLowerCase().includes(cuisine.toLowerCase())) || r.name.toLowerCase().includes(cuisine.toLowerCase());
    const matchLocation = !location || r.area.toLowerCase().includes(location.toLowerCase());
    const matchBudget =
      !budget ||
      (budget === "low" && r.costForTwo <= 400) ||
      (budget === "medium" && r.costForTwo > 400 && r.costForTwo <= 1000) ||
      (budget === "high" && r.costForTwo > 1000);
    return matchCuisine && matchLocation && matchBudget;
  });
}
