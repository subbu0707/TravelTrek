import { useState } from "react";
import { Search, Calendar, ArrowRight } from "lucide-react";
import Header from "@/components/Header";

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Hidden Gems in Southeast Asia",
    excerpt:
      "Discover the secret spots that most tourists never find, from secluded beaches to mystical temples.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "March 15, 2024",
    category: "Adventure",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Budget Travel Guide: Europe Under $50/Day",
    excerpt:
      "Learn how to explore Europe's most beautiful cities without breaking the bank.",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "March 12, 2024",
    category: "Budget Travel",
    readTime: "12 min read",
  },
  {
    id: 3,
    title: "Solo Female Travel: Safety Tips & Best Destinations",
    excerpt:
      "Essential advice and recommended destinations for women traveling alone.",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "March 10, 2024",
    category: "Solo Travel",
    readTime: "10 min read",
  },
  {
    id: 4,
    title: "Photography Tips for Travel Enthusiasts",
    excerpt:
      "Capture stunning travel photos with these professional techniques and camera settings.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "March 8, 2024",
    category: "Photography",
    readTime: "6 min read",
  },
];

const categories = [
  "All",
  "Adventure",
  "Budget Travel",
  "Solo Travel",
  "Photography",
  "Food",
  "Culture",
];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Travel Blog</h1>
            <p className="text-xl text-blue-100 mb-8">
              Stories, tips, and inspiration for your next adventure
            </p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 py-2 text-base text-gray-900 rounded-md border outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-3 py-1 text-sm border rounded-md hover:bg-blue-50 transition cursor-pointer"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-xl border bg-white shadow-sm overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-4 left-4 bg-white text-gray-800 px-3 py-1 rounded-md text-sm font-medium">
                    {post.category}
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 gap-4 mb-4">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 hover:bg-gray-50 transition group">
                    Read More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
