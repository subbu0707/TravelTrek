import { useState } from "react";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import Header from "@/components/Header";

const popularRegions = [
  {
    name: "Europe",
    count: "25 destinations",
    color: "bg-red-100 text-red-800",
  },
  {
    name: "Asia",
    count: "18 destinations",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Americas",
    count: "22 destinations",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Africa",
    count: "12 destinations",
    color: "bg-yellow-100 text-yellow-800",
  },
];

const Map = () => {
  const [notified, setNotified] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero + Search Bar */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Interactive Travel Map</h1>
            <p className="text-xl text-blue-100 mb-8">
              Explore destinations around the world with our interactive map
            </p>
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search locations on map..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 py-2 text-base text-gray-900 rounded-md border outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-4 rounded-md transition">
                <SlidersHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Coming Soon */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="rounded-xl border bg-white shadow-sm h-96 lg:h-[600px]">
            <div className="p-0 h-full">
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Interactive Map Coming Soon
                  </h3>
                  <p className="text-gray-600 max-w-md">
                    We're working on an amazing interactive map experience that
                    will let you explore destinations by clicking on different
                    regions of the world.
                  </p>
                  <button
                    onClick={() => setNotified(true)}
                    disabled={notified}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium transition disabled:opacity-70 disabled:cursor-default"
                  >
                    {notified
                      ? "You'll Be Notified!"
                      : "Get Notified When Ready"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Regions */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Popular Regions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularRegions.map((region) => (
              <div
                key={region.name}
                className="rounded-xl border bg-white shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="p-4 text-center">
                  <div
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${region.color} mb-2`}
                  >
                    {region.name}
                  </div>
                  <p className="text-gray-600">{region.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Map;
