import { Baby, Droplets, Leaf, Shield, Beef } from "lucide-react";

const badges = [
  {
    icon: Shield,
    label: "Paediatric-informed",
  },
  {
    icon: Beef,
    label: "Grass-fed & pasture-raised",
  },
  {
    icon: Droplets,
    label: "Low sodium",
  },
  {
    icon: Leaf,
    label: "No spices / no sugar",
  },
  {
    icon: Baby,
    label: "Teething-safe texture",
  },
];

export default function TrustBadges() {
  return (
    <section className="bg-accent/50 py-8 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-accent-foreground"
              data-testid={`badge-trust-${index}`}
            >
              <badge.icon className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
