import type { Destination } from "@/types";
import DestinationCard from "./DestinationCard";

const trendingDestinations: Destination[] = [
  {
    id: 7,
    name: "Jaipur",
    country: "India",
    description:
      "The Pink City offers magnificent palaces, vibrant markets, and rich Rajasthani culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=800&h=600&fit=crop",
    tags: ["cultural", "historical"],
    budget: "Medium Budget",
    trending: true,
  },
  {
    id: 8,
    name: "Rishikesh",
    country: "India",
    description:
      "The Yoga Capital of the World, nestled in the foothills of the Himalayas by the Ganges.",
    imageUrl:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop",
    tags: ["spiritual", "adventure"],
    budget: "Low Budget",
    trending: true,
  },
  {
    id: 9,
    name: "Udaipur",
    country: "India",
    description:
      "The City of Lakes with stunning palaces, romantic boat rides, and royal heritage.",
    imageUrl:
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&h=600&fit=crop",
    tags: ["romantic", "luxury"],
    budget: "Medium Budget",
    trending: true,
  },
  {
    id: 10,
    name: "Hampi",
    country: "India",
    description:
      "Ancient ruins and boulder landscapes create a unique UNESCO World Heritage experience.",
    imageUrl:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=600&fit=crop",
    tags: ["historical", "adventure"],
    budget: "Low Budget",
    trending: true,
  },
];

const TrendingDestinations = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Trending Indian Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Currently popular destinations in India that travelers are talking
            about
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingDestinations;
