import { Link } from "react-router-dom";
import type { Destination } from "@/types";
import DestinationCard from "./DestinationCard";

const featuredDestinations: Destination[] = [
  {
    id: 1,
    name: "Taj Mahal",
    country: "India",
    description:
      "One of the Seven Wonders of the World, this iconic white marble mausoleum is a symbol of eternal love and India's rich Mughal heritage.",
    imageUrl:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop",
    tags: ["cultural", "historical"],
    budget: "Medium Budget",
    featured: true,
  },
  {
    id: 2,
    name: "Kerala Backwaters",
    country: "India",
    description:
      "Experience the serene beauty of Kerala's backwaters with traditional houseboats, lush green landscapes, and peaceful waterways.",
    imageUrl:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop",
    tags: ["nature", "relaxation"],
    budget: "Low Budget",
    featured: true,
  },
  {
    id: 3,
    name: "Golden Temple",
    country: "India",
    description:
      "The holiest Gurdwara of Sikhism, this stunning golden temple in Amritsar offers spiritual peace and architectural magnificence.",
    imageUrl:
      "https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&h=600&fit=crop",
    tags: ["spiritual", "cultural"],
    budget: "Low Budget",
    featured: true,
  },
  {
    id: 4,
    name: "Rajasthan Palaces",
    country: "India",
    description:
      "Explore the royal heritage of Rajasthan with magnificent palaces, vibrant culture, and desert landscapes in cities like Jaipur and Udaipur.",
    imageUrl:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=600&fit=crop",
    tags: ["cultural", "luxury"],
    budget: "Medium Budget",
    featured: true,
  },
  {
    id: 5,
    name: "Goa Beaches",
    country: "India",
    description:
      "Relax on pristine beaches, enjoy water sports, and experience the unique Portuguese-influenced culture of India's beach paradise.",
    imageUrl:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop",
    tags: ["beach", "relaxation"],
    budget: "Medium Budget",
    featured: true,
  },
  {
    id: 6,
    name: "Himalayas",
    country: "India",
    description:
      "Adventure awaits in the mighty Himalayas with trekking, mountain climbing, and breathtaking views of snow-capped peaks.",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    tags: ["adventure", "mountain"],
    budget: "Low Budget",
    featured: true,
  },
];

const FeaturedDestinations = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Featured Indian Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover India's most stunning destinations, from ancient wonders to
            natural beauty, perfect for your next unforgettable adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition"
          >
            View All Destinations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
