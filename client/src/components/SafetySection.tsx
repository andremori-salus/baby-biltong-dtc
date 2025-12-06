import { Card } from "@/components/ui/card";
import { Ruler, Droplet, Beef, AlertCircle, Leaf } from "lucide-react";

const safetyPrinciples = [
  {
    icon: Ruler,
    title: "Extra-thick cuts",
    description: "Cut at 25-30mm thickness - much thicker than regular biltong. This prevents snapping and ensures the stick stays intact during gnawing.",
  },
  {
    icon: Droplet,
    title: "Super-dry texture",
    description: "Dried until completely rock-hard with no soft spots. The extremely dry texture means babies cannot tear or rip pieces off.",
  },
  {
    icon: Beef,
    title: "Very lean meat",
    description: "Only silverside or topside cuts with all visible fat trimmed. No soft fat that could potentially tear off during chewing.",
  },
  {
    icon: AlertCircle,
    title: "Low sodium (under 400mg/100g)",
    description: "Salt content kept at 0.5-1% of weight - significantly lower than regular biltong. Safer for developing kidneys.",
  },
  {
    icon: Leaf,
    title: "No spices or additives",
    description: "Zero spices, no sugar, no MSG, no nitrates. Just lean beef, minimal salt, and a touch of vinegar. Reduces irritation and allergy risks.",
  },
];

export default function SafetySection() {
  return (
    <section id="safety" className="py-20 lg:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How we make baby-safe biltong
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every step of our process is designed with your baby's safety in mind. 
            Here's why Billies is different from regular biltong.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyPrinciples.map((principle, index) => (
            <Card 
              key={index} 
              className="p-6"
              data-testid={`card-safety-${index}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <principle.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{principle.title}</h3>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
