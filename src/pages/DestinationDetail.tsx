import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  Heart,
  Share2,
  Plus,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface DestinationInfo {
  id: number;
  name: string;
  state: string;
  country: string;
  description: string;
  imageUrl: string;
  tags: string[];
  budget: string;
  rating: number;
  reviews: number;
  bestTime: string;
  duration: string;
  estimatedBudget: string;
  highlights: string[];
  thingsToDo: string[];
}

const destinationsData: Record<string, DestinationInfo> = {
  "1": {
    id: 1,
    name: "Taj Mahal",
    state: "Uttar Pradesh",
    country: "India",
    description:
      "One of the Seven Wonders of the World, this iconic white marble mausoleum is a symbol of eternal love and India's rich Mughal heritage. Built by Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal, the Taj Mahal is considered the finest example of Mughal architecture.",
    imageUrl:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&h=800&fit=crop",
    tags: ["cultural", "historical", "romantic"],
    budget: "Medium Budget",
    rating: 4.8,
    reviews: 12543,
    bestTime: "October to March",
    duration: "1-2 days",
    estimatedBudget: "₹5,000 - ₹15,000 per person",
    highlights: [
      "Main Taj Mahal monument and gardens",
      "Agra Fort - UNESCO World Heritage Site",
      "Mehtab Bagh for sunset views",
      "Local handicraft markets",
    ],
    thingsToDo: [
      "Photography at sunrise/sunset",
      "Guided heritage tours",
      "Shopping for marble inlay work",
      "Traditional Mughlai cuisine tasting",
    ],
  },
  "2": {
    id: 2,
    name: "Kerala Backwaters",
    state: "Kerala",
    country: "India",
    description:
      "Experience the serene beauty of Kerala's backwaters with traditional houseboats, lush green landscapes, and peaceful waterways. Navigate through a network of canals, rivers, and lakes while staying in converted rice barges and enjoying authentic Kerala cuisine.",
    imageUrl:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&h=800&fit=crop",
    tags: ["nature", "relaxation", "cultural"],
    budget: "Low Budget",
    rating: 4.7,
    reviews: 10234,
    bestTime: "September to March",
    duration: "2-3 days",
    estimatedBudget: "₹4,000 - ₹12,000 per person",
    highlights: [
      "Alleppey houseboat cruise",
      "Kumarakom Bird Sanctuary",
      "Vembanad Lake",
      "Traditional village life experience",
    ],
    thingsToDo: [
      "Overnight houseboat stay",
      "Canoe rides through narrow canals",
      "Ayurvedic spa treatments",
      "Kerala cooking class",
      "Toddy shop visits",
    ],
  },
  "3": {
    id: 3,
    name: "Golden Temple",
    state: "Punjab",
    country: "India",
    description:
      "The holiest Gurdwara of Sikhism, this stunning golden temple in Amritsar offers spiritual peace and architectural magnificence. Also known as Harmandir Sahib, the temple's golden dome reflects beautifully in the sacred Amrit Sarovar (pool of nectar). The community kitchen (langar) serves free meals to over 100,000 visitors daily.",
    imageUrl:
      "https://images.unsplash.com/photo-1466442929976-97f336a657be?w=1200&h=800&fit=crop",
    tags: ["spiritual", "cultural", "architecture"],
    budget: "Low Budget",
    rating: 4.9,
    reviews: 14567,
    bestTime: "October to March",
    duration: "1-2 days",
    estimatedBudget: "₹3,000 - ₹8,000 per person",
    highlights: [
      "Golden Temple (Harmandir Sahib) main complex",
      "Akal Takht - highest temporal seat of Sikhs",
      "Jallianwala Bagh memorial",
      "Wagah Border ceremony",
      "Guru Ram Das Langar Hall",
    ],
    thingsToDo: [
      "Participating in prayer ceremonies",
      "Volunteering in community kitchen (langar)",
      "Early morning temple circumambulation",
      "Attending evening prayers (rehras)",
      "Exploring Sikh history museum",
      "Witnessing the holy book ceremony",
    ],
  },
  "4": {
    id: 4,
    name: "Rajasthan Palaces",
    state: "Rajasthan",
    country: "India",
    description:
      "Discover the royal heritage of Rajasthan with magnificent palaces like Hawa Mahal, City Palace, and Amber Fort. Experience vibrant culture, desert landscapes, and royal luxury in cities like Jaipur, Udaipur, and Jodhpur.",
    imageUrl:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&h=800&fit=crop",
    tags: ["cultural", "luxury", "historical"],
    budget: "Medium Budget",
    rating: 4.7,
    reviews: 11234,
    bestTime: "October to March",
    duration: "4-6 days",
    estimatedBudget: "₹8,000 - ₹25,000 per person",
    highlights: [
      "Hawa Mahal (Palace of Winds)",
      "Amber Fort elephant ride",
      "City Palace of Udaipur",
      "Mehrangarh Fort in Jodhpur",
      "Jaisalmer Sand Dunes",
    ],
    thingsToDo: [
      "Desert safari and camel ride",
      "Heritage palace hotel stay",
      "Traditional Rajasthani dinner",
      "Shopping for textiles and jewelry",
      "Folk dance performances",
    ],
  },
  "5": {
    id: 5,
    name: "Goa Beaches",
    state: "Goa",
    country: "India",
    description:
      "India's beach paradise offering pristine sandy shores, vibrant nightlife, Portuguese colonial architecture, and delicious seafood. From bustling Baga Beach to serene Palolem, Goa has something for every traveler.",
    imageUrl:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&h=800&fit=crop",
    tags: ["beach", "relaxation", "nightlife"],
    budget: "Low Budget",
    rating: 4.5,
    reviews: 15678,
    bestTime: "November to February",
    duration: "3-5 days",
    estimatedBudget: "₹5,000 - ₹15,000 per person",
    highlights: [
      "Baga and Calangute beaches",
      "Basilica of Bom Jesus (UNESCO)",
      "Fort Aguada",
      "Dudhsagar Waterfalls",
      "Spice plantations",
    ],
    thingsToDo: [
      "Beach hopping and water sports",
      "Old Goa church visits",
      "Seafood dining by the beach",
      "Night markets and clubs",
      "River cruises",
    ],
  },
  "6": {
    id: 6,
    name: "Himalayas",
    state: "Himachal Pradesh",
    country: "India",
    description:
      "The mighty Himalayas offer breathtaking mountain vistas, world-class trekking routes, spiritual retreats, and adventure sports. From Manali to Shimla, experience snow-capped peaks and pristine valleys.",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop",
    tags: ["adventure", "mountain", "trekking"],
    budget: "Low Budget",
    rating: 4.8,
    reviews: 8765,
    bestTime: "March to June, September to November",
    duration: "5-7 days",
    estimatedBudget: "₹6,000 - ₹20,000 per person",
    highlights: [
      "Rohtang Pass snow point",
      "Solang Valley adventure sports",
      "Shimla Mall Road and Ridge",
      "Kullu Valley paragliding",
      "Dharamshala and McLeodganj",
    ],
    thingsToDo: [
      "Trekking and hiking trails",
      "Paragliding in Solang Valley",
      "River rafting in Kullu",
      "Visiting Buddhist monasteries",
      "Camping under the stars",
    ],
  },
  "7": {
    id: 7,
    name: "Varanasi Ghats",
    state: "Uttar Pradesh",
    country: "India",
    description:
      "One of the world's oldest continuously inhabited cities, Varanasi is the spiritual heart of India. Witness ancient rituals on the Ganges River ghats, explore narrow lanes filled with temples, and experience profound spirituality. The evening Ganga Aarti is a mesmerizing experience.",
    imageUrl:
      "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?w=1200&h=800&fit=crop",
    tags: ["spiritual", "cultural", "historical"],
    budget: "Low Budget",
    rating: 4.6,
    reviews: 9876,
    bestTime: "October to March",
    duration: "2-3 days",
    estimatedBudget: "₹4,000 - ₹12,000 per person",
    highlights: [
      "Dashashwamedh Ghat evening aarti",
      "Manikarnika Ghat (cremation ghat)",
      "Kashi Vishwanath Temple",
      "Sarnath Buddhist site",
      "Boat ride on the Ganges at sunrise",
    ],
    thingsToDo: [
      "Morning boat ride on Ganges",
      "Temple hopping in old lanes",
      "Attending evening Ganga Aarti",
      "Spiritual discourse sessions",
      "Shopping for Banarasi silk sarees",
    ],
  },
  "8": {
    id: 8,
    name: "Mumbai Gateway",
    state: "Maharashtra",
    country: "India",
    description:
      "India's financial capital and Bollywood hub, Mumbai is a bustling metropolis where colonial architecture meets modern skyscrapers. Visit the iconic Gateway of India, Marine Drive, and experience the city's vibrant street food culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200&h=800&fit=crop",
    tags: ["city", "cultural", "modern"],
    budget: "High Budget",
    rating: 4.4,
    reviews: 13456,
    bestTime: "October to February",
    duration: "3-4 days",
    estimatedBudget: "₹10,000 - ₹30,000 per person",
    highlights: [
      "Gateway of India",
      "Marine Drive (Queen's Necklace)",
      "Elephanta Caves (UNESCO)",
      "Chhatrapati Shivaji Terminus",
      "Bollywood studio tour",
    ],
    thingsToDo: [
      "Street food tour at Mohammed Ali Road",
      "Ferry to Elephanta Island",
      "Shopping at Colaba Causeway",
      "Watching sunset at Marine Drive",
      "Visiting Dharavi art district",
    ],
  },
  "9": {
    id: 9,
    name: "Andaman Islands",
    state: "Andaman & Nicobar",
    country: "India",
    description:
      "A tropical paradise in the Bay of Bengal featuring pristine beaches, crystal-clear waters, coral reefs, and rich marine life. Perfect for diving, snorkeling, and beach relaxation with untouched natural beauty.",
    imageUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=800&fit=crop",
    tags: ["beach", "adventure", "tropical"],
    budget: "Low Budget",
    rating: 4.7,
    reviews: 7654,
    bestTime: "November to May",
    duration: "5-7 days",
    estimatedBudget: "₹15,000 - ₹35,000 per person",
    highlights: [
      "Radhanagar Beach (Asia's best beach)",
      "Cellular Jail (Kala Pani)",
      "Havelock Island",
      "Neil Island coral reefs",
      "Ross Island ruins",
    ],
    thingsToDo: [
      "Scuba diving and snorkeling",
      "Glass-bottom boat ride",
      "Bioluminescence kayaking",
      "Trekking through mangrove forests",
      "Light and sound show at Cellular Jail",
    ],
  },
  "10": {
    id: 10,
    name: "Khajuraho Temples",
    state: "Madhya Pradesh",
    country: "India",
    description:
      "UNESCO World Heritage Site featuring exquisite medieval temples renowned for their intricate sculptures and architectural brilliance. These 1000-year-old temples showcase the pinnacle of Indian art and craftsmanship.",
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&h=800&fit=crop",
    tags: ["historical", "cultural", "architecture"],
    budget: "Medium Budget",
    rating: 4.5,
    reviews: 6543,
    bestTime: "October to March",
    duration: "1-2 days",
    estimatedBudget: "₹3,000 - ₹10,000 per person",
    highlights: [
      "Western Group of Temples",
      "Kandariya Mahadeva Temple",
      "Lakshmana Temple sculptures",
      "Light and Sound show",
      "Archaeological museum",
    ],
    thingsToDo: [
      "Guided temple tour",
      "Evening light and sound show",
      "Cycling around temple complexes",
      "Visiting Panna National Park",
      "Photography of ancient architecture",
    ],
  },
  "11": {
    id: 11,
    name: "Ladakh Valley",
    state: "Jammu & Kashmir",
    country: "India",
    description:
      "Known as 'Little Tibet', Ladakh offers dramatic landscapes, ancient Buddhist monasteries, high-altitude deserts, and crystal-clear lakes. Experience unique culture, adventure sports, and some of the world's highest motorable passes.",
    imageUrl:
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=1200&h=800&fit=crop",
    tags: ["adventure", "mountain", "spiritual"],
    budget: "Low Budget",
    rating: 4.8,
    reviews: 8901,
    bestTime: "June to September",
    duration: "7-10 days",
    estimatedBudget: "₹15,000 - ₹40,000 per person",
    highlights: [
      "Pangong Tso Lake",
      "Nubra Valley sand dunes",
      "Khardung La Pass",
      "Thiksey Monastery",
      "Magnetic Hill",
    ],
    thingsToDo: [
      "Road trip on world's highest roads",
      "Camping at Pangong Lake",
      "River rafting on Zanskar River",
      "Visiting ancient monasteries",
      "Double-humped camel ride in Nubra",
    ],
  },
  "12": {
    id: 12,
    name: "Mysore Palace",
    state: "Karnataka",
    country: "India",
    description:
      "The magnificent Mysore Palace is a stunning example of Indo-Saracenic architecture and the royal heritage of Karnataka. Famous for its grandeur, intricate artwork, and the spectacular Dussehra celebrations with illuminated palace views.",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=800&fit=crop",
    tags: ["cultural", "historical", "architecture"],
    budget: "Low Budget",
    rating: 4.6,
    reviews: 9234,
    bestTime: "October to February",
    duration: "2-3 days",
    estimatedBudget: "₹4,000 - ₹12,000 per person",
    highlights: [
      "Mysore Palace illumination",
      "Chamundi Hills temple",
      "Brindavan Gardens fountain show",
      "St. Philomena's Church",
      "Mysore Zoo",
    ],
    thingsToDo: [
      "Palace tour with audio guide",
      "Dussehra celebrations (October)",
      "Chamundi Hill trek",
      "Shopping for Mysore silk and sandalwood",
      "Traditional Mysore Pak tasting",
    ],
  },
};

const budgetStyles: Record<string, string> = {
  "Low Budget": "bg-green-100 text-green-800",
  "Medium Budget": "bg-amber-100 text-amber-800",
  "High Budget": "bg-red-100 text-red-800",
};

const DestinationDetail = () => {
  const { id } = useParams();
  const destination = destinationsData[id || ""];

  if (!destination) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Destination Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The destination you're looking for doesn't exist.
          </p>
          <Link
            to="/destinations"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition"
          >
            Back to Destinations
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Image */}
      <section className="relative h-[50vh] md:h-[60vh]">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Back button at top */}
        <div className="absolute top-6 left-0 right-0 px-8">
          <div className="container mx-auto">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-5xl ml-4 md:ml-10 lg:ml-16">
            <div className="flex items-center gap-2 text-white/80 mb-2">
              <MapPin className="w-4 h-4" />
              <span>
                {destination.state}, {destination.country}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {destination.name}
            </h1>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-white font-medium">
                  {destination.rating}
                </span>
                <span className="text-white/70">
                  ({destination.reviews.toLocaleString()} reviews)
                </span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${budgetStyles[destination.budget] || "bg-gray-100 text-gray-800"}`}
              >
                {destination.budget}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  About {destination.name}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {destination.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Must-See Highlights</h2>
                <ul className="space-y-3">
                  {destination.highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Things to Do */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Things to Do</h2>
                <ul className="space-y-3">
                  {destination.thingsToDo.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Trip Information */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Trip Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Best Time to Visit</p>
                      <p className="text-sm text-muted-foreground">
                        {destination.bestTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">
                        Recommended Duration
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {destination.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Estimated Budget</p>
                      <p className="text-sm text-muted-foreground">
                        {destination.estimatedBudget}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Destination Type */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Destination Type</h3>
                <div className="flex flex-wrap gap-2">
                  {destination.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  to="/itinerary"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition"
                >
                  <Plus className="w-4 h-4" />
                  Add to Itinerary
                </Link>
                <button className="w-full flex items-center justify-center gap-2 border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary/5 transition">
                  <Heart className="w-4 h-4" />
                  Save to Wishlist
                </button>
                <button className="w-full flex items-center justify-center gap-2 border py-3 rounded-lg font-medium hover:bg-gray-50 transition">
                  <Share2 className="w-4 h-4" />
                  Share Destination
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DestinationDetail;
