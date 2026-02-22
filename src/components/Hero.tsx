import { Link } from "react-router-dom";
import { Search, Mouse } from "lucide-react";

const Hero = () => {
  return (
    <>
      {/* Hero Image Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Discover Your Next
            <br />
            <span className="text-blue-400">Adventure</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto">
            Explore breathtaking destinations, plan perfect itineraries, and
            create unforgettable memories around the world.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              to="/search"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition"
            >
              Start Exploring
            </Link>
            <Link
              to="/destinations"
              className="bg-white/90 text-gray-900 px-8 py-4 rounded-lg font-medium hover:bg-white transition border border-white/20"
            >
              View Destinations
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-3 animate-bounce">
          <span className="text-sm text-white/80 tracking-widest">
            Scroll to explore
          </span>
          <Mouse className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* Search Section Below Image */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
            Where do you want to go?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Search from thousands of destinations worldwide
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-full shadow-lg border p-2 flex items-center gap-2">
              <Search className="w-5 h-5 text-muted-foreground ml-4" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="flex-1 px-4 py-3 outline-none"
              />
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition">
                Search
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
              <span className="text-sm text-muted-foreground">
                Popular searches:
              </span>
              {["Bali", "Santorini", "Tokyo", "Swiss Alps", "Machu Picchu"].map(
                (place) => (
                  <Link
                    key={place}
                    to={`/search?q=${place}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {place}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
