import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of travelers who have discovered their dream
          destinations with TravelTrek. Create your account today and start
          planning your next unforgettable journey.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/auth"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition"
          >
            Get Started
          </Link>
          <Link
            to="/destinations"
            className="bg-white text-foreground px-8 py-4 rounded-lg font-medium hover:bg-gray-50 transition border"
          >
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
