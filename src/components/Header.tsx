import { Link } from "react-router-dom";
import { Menu, MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold flex items-center gap-1">
            <MapPin className="w-8 h-8 text-primary" />
            <span className="text-black">TravelTrek</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/destinations" className="hover:text-primary transition">
              Destinations
            </Link>
            <Link to="/search" className="hover:text-primary transition">
              Search
            </Link>
            <Link to="/map" className="hover:text-primary transition">
              Map
            </Link>
            <Link to="/blog" className="hover:text-primary transition">
              Blog
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/auth"
              className="text-sm font-medium hover:text-primary transition"
            >
              Sign In
            </Link>
            <Link
              to="/auth"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition"
            >
              Sign Up
            </Link>
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
