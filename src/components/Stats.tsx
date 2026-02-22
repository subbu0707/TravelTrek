import { MapPin, Users, Star, Globe } from "lucide-react";

const stats = [
  {
    icon: MapPin,
    value: "100+",
    label: "Destinations",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Happy Travelers",
  },
  {
    icon: Star,
    value: "25K+",
    label: "Reviews",
  },
  {
    icon: Globe,
    value: "200+",
    label: "Countries",
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-primary-foreground/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
