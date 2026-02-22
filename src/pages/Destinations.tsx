import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Header from "@/components/Header";
import DestinationCard from "@/components/DestinationCard";
import type { Destination } from "@/types";

const allDestinations: Destination[] = [
  {
    id: 1,
    name: "Taj Mahal",
    country: "India",
    description:
      "One of the Seven Wonders of the World, this iconic white marble mausoleum is a symbol of eternal love and India's rich Mughal heritage.",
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
      "Experience the serene beauty of Kerala's backwaters with traditional houseboats, lush green landscapes, and peaceful waterways. Navigate through a network of canals, rivers, and lakes while staying in converted rice barges and enjoying authentic Kerala cuisine.",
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
      "The holiest Gurdwara of Sikhism, this stunning golden temple in Amritsar offers spiritual peace and architectural magnificence. The temple's golden dome reflects beautifully in the sacred pool, and the community kitchen serves free meals to thousands daily.",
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
      "Discover the royal heritage of Rajasthan with magnificent palaces like Hawa Mahal, City Palace, and Amber Fort. Experience vibrant culture, desert landscapes, and royal luxury in cities like Jaipur, Udaipur, and Jodhpur.",
    imageUrl:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop",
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
      "India's beach paradise offering pristine sandy shores, vibrant nightlife, Portuguese colonial architecture, and delicious seafood. From bustling Baga Beach to serene Palolem, Goa has something for every traveler.",
    imageUrl:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop",
    tags: ["beach", "relaxation", "nightlife"],
    budget: "Low Budget",
    featured: true,
    region: "West India",
  },
  {
    id: 6,
    name: "Himalayas",
    country: "India",
    description:
      "The mighty Himalayas offer breathtaking mountain vistas, world-class trekking routes, spiritual retreats, and adventure sports. From Manali to Shimla, experience snow-capped peaks and pristine valleys.",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    tags: ["adventure", "mountain", "trekking"],
    budget: "Low Budget",
    featured: true,
    region: "North India",
  },
  {
    id: 7,
    name: "Varanasi Ghats",
    country: "India",
    description:
      "One of the world's oldest continuously inhabited cities, Varanasi is the spiritual heart of India. Witness ancient rituals on the Ganges River ghats, explore narrow lanes filled with temples, and experience profound spirituality.",
    imageUrl:
      "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?w=800&h=600&fit=crop",
    tags: ["spiritual", "cultural", "historical"],
    budget: "Medium Budget",
    region: "North India",
  },
  {
    id: 8,
    name: "Mumbai Gateway",
    country: "India",
    description:
      "India's financial capital and Bollywood hub, Mumbai is a bustling metropolis where colonial architecture meets modern skyscrapers. Visit the iconic Gateway of India, Marine Drive, and experience the city's vibrant street food culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&h=600&fit=crop",
    tags: ["city", "cultural", "modern"],
    budget: "High Budget",
    region: "West India",
  },
  {
    id: 9,
    name: "Andaman Islands",
    country: "India",
    description:
      "A tropical paradise in the Bay of Bengal featuring pristine beaches, crystal-clear waters, coral reefs, and rich marine life. Perfect for diving, snorkeling, and beach relaxation with untouched natural beauty.",
    imageUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
    tags: ["beach", "adventure", "tropical"],
    budget: "Low Budget",
    region: "East India",
  },
  {
    id: 10,
    name: "Khajuraho Temples",
    country: "India",
    description:
      "UNESCO World Heritage Site featuring exquisite medieval temples renowned for their intricate sculptures and architectural brilliance. These 1000-year-old temples showcase the pinnacle of Indian art and craftsmanship.",
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop",
    tags: ["historical", "cultural", "architecture"],
    budget: "Medium Budget",
    region: "Central India",
  },
  {
    id: 11,
    name: "Ladakh Valley",
    country: "India",
    description:
      "Known as 'Little Tibet', Ladakh offers dramatic landscapes, ancient Buddhist monasteries, high-altitude deserts, and crystal-clear lakes. Experience unique culture, adventure sports, and some of the world's highest motorable passes.",
    imageUrl:
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&h=600&fit=crop",
    tags: ["adventure", "mountain", "spiritual"],
    budget: "Low Budget",
    region: "North India",
  },
  {
    id: 12,
    name: "Mysore Palace",
    country: "India",
    description:
      "The magnificent Mysore Palace is a stunning example of Indo-Saracenic architecture and the royal heritage of Karnataka. Famous for its grandeur, intricate artwork, and the spectacular Dussehra celebrations with illuminated palace views.",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    tags: ["cultural", "historical", "architecture"],
    budget: "Low Budget",
    region: "South India",
  },
];

const regions = [
  "All Regions",
  "North India",
  "South India",
  "East India",
  "West India",
  "Central India",
];
const budgets = ["All Budgets", "Low Budget", "Medium Budget", "High Budget"];
const types = [
  "All Types",
  "cultural",
  "historical",
  "spiritual",
  "adventure",
  "beach",
  "nature",
  "mountain",
  "luxury",
  "romantic",
];

const Destinations = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedBudget, setSelectedBudget] = useState("All Budgets");
  const [selectedType, setSelectedType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinations = useMemo(() => {
    return allDestinations.filter((dest) => {
      const matchesRegion =
        selectedRegion === "All Regions" || dest.region === selectedRegion;
      const matchesBudget =
        selectedBudget === "All Budgets" || dest.budget === selectedBudget;
      const matchesType =
        selectedType === "All Types" || dest.tags.includes(selectedType);
      const matchesSearch =
        !searchQuery ||
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesBudget && matchesType && matchesSearch;
    });
  }, [selectedRegion, selectedBudget, selectedType, searchQuery]);

  const hasFilters =
    selectedRegion !== "All Regions" ||
    selectedBudget !== "All Budgets" ||
    selectedType !== "All Types" ||
    searchQuery !== "";

  const clearFilters = () => {
    setSelectedRegion("All Regions");
    setSelectedBudget("All Budgets");
    setSelectedType("All Types");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">
            Explore Indian Destinations
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Discover incredible India - from ancient monuments to pristine
            beaches, spiritual sites to adventure destinations
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground hidden md:block" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {budgets.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-3">
            Showing {filteredDestinations.length} of {allDestinations.length}{" "}
            destinations
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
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
              <p className="text-xl text-muted-foreground mb-4">
                No destinations found matching your filters.
              </p>
              <button
                onClick={clearFilters}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Destinations;
