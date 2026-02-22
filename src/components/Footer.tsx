import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">TravelTrek</h3>
            <p className="text-sm">
              Discover the world's most amazing destinations and plan your
              perfect trip.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Destinations</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/destinations?region=europe"
                  className="hover:text-white transition"
                >
                  Europe
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations?region=asia"
                  className="hover:text-white transition"
                >
                  Asia
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations?region=americas"
                  className="hover:text-white transition"
                >
                  Americas
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations?region=africa"
                  className="hover:text-white transition"
                >
                  Africa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/search" className="hover:text-white transition">
                  Search Destinations
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-white transition">
                  Interactive Map
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition">
                  Travel Blog
                </Link>
              </li>
              <li>
                <Link to="/itinerary" className="hover:text-white transition">
                  Itinerary Planner
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/auth" className="hover:text-white transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition">
                  My Reviews
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>© 2024 TravelTrek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
