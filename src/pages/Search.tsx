import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon, X } from "lucide-react";
import Header from "@/components/Header";
import DestinationCard from "@/components/DestinationCard";
import type { Destination } from "@/types";

const allDestinations: Destination[] = [
  {
    id: 1,
    name: "Taj Mahal",
    country: "India",
    description:
      "One of the Seven Wonders of the World, this iconic white marble mausoleum is a symbol of eternal love.",
    imageUrl:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop",
    tags: ["cultural", "historical", "romantic"],
    budget: "Medium Budget",
    featured: true,
    region: "North India",
  },
  {
    id: 2,
    name: "Kerala Backwaters",
    country: "India",
    description:
      "Experience the serene beauty of Kerala's backwaters with traditional houseboats and lush landscapes.",
    imageUrl:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop",
    tags: ["nature", "relaxation", "cultural"],
    budget: "Low Budget",
    featured: true,
    region: "South India",
  },
  {
    id: 3,
    name: "Golden Temple",
    country: "India",
    description:
      "The holiest Gurdwara of Sikhism, offering spiritual peace and architectural magnificence.",
    imageUrl:
      "https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&h=600&fit=crop",
    tags: ["spiritual", "cultural", "architecture"],
    budget: "Low Budget",
    featured: true,
    region: "North India",
  },
  {
    id: 4,
    name: "Rajasthan Palaces",
    country: "India",
    description:
      "Explore the royal heritage with magnificent palaces and vibrant culture in Rajasthan.",
    imageUrl:
      "https://images.unsplash.com/photo-1599661046289-e31897846263?w=800&h=600&fit=crop",
    tags: ["cultural", "luxury", "historical"],
    budget: "Medium Budget",
    featured: true,
    region: "West India",
  },
  {
    id: 5,
    name: "Goa Beaches",
    country: "India",
    description:
      "Relax on pristine beaches and experience unique Portuguese-influenced culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop",
    tags: ["beach", "relaxation", "nightlife"],
    budget: "Medium Budget",
    featured: true,
    region: "West India",
  },
];

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinations = useMemo(() => {
    if (!searchQuery.trim()) return allDestinations;
    const q = searchQuery.toLowerCase();
    return allDestinations.filter(
      (dest) =>
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        dest.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Title Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Search Results</h1>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Find your perfect Indian destination from our curated collection
          </p>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="relative max-w-2xl mx-auto">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search destinations by name, country, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-base"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Search Results */}
      <main className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  buttonText="View Details"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground mb-6">
                No destinations found
              </p>
              <button
                onClick={() => navigate("/destinations")}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition"
              >
                Browse All Destinations
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Search;
