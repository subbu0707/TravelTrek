import { Link } from "react-router-dom";
import { MapPin, TrendingUp } from "lucide-react";
import type { Destination } from "@/types";
import { cn } from "@/lib/utils";

const budgetStyles: Record<string, string> = {
  "Low Budget": "bg-green-100 text-green-800",
  "Medium Budget": "bg-amber-100 text-amber-800",
  "High Budget": "bg-red-100 text-red-800",
};

interface DestinationCardProps {
  destination: Destination;
  buttonText?: string;
}

const DestinationCard = ({
  destination,
  buttonText = "Explore Destination",
}: DestinationCardProps) => {
  return (
    <Link
      to={`/destination/${destination.id}`}
      className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {destination.trending && (
          <div className="absolute top-4 left-4 flex items-center gap-1 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            Trending
          </div>
        )}

        {destination.budget && (
          <div
            className={cn(
              "absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-medium",
              budgetStyles[destination.budget] || "bg-gray-100 text-gray-800",
            )}
          >
            {destination.budget}
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{destination.country}</span>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {destination.description}
        </p>

        <div className="flex items-center flex-wrap gap-2 mb-4">
          {destination.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex">
          <span className="w-full text-center bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            {buttonText}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;
