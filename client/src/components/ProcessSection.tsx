import { Card } from "@/components/ui/card";

const steps = [
  {
    number: 1,
    title: "Choose the right cut",
    description: "Select lean silverside or topside beef with no visible fat. Trim any remaining fat completely.",
  },
  {
    number: 2,
    title: "Cut extra thick",
    description: "Slice into strips 25-30mm thick and 20-25mm wide - much thicker than regular biltong.",
  },
  {
    number: 3,
    title: "Light seasoning",
    description: "Apply minimal salt (0.5-1% of weight) and brown vinegar only. No spices, no sugar, no additives.",
  },
  {
    number: 4,
    title: "Slow, thorough drying",
    description: "Dry for 7-10+ days until completely rock-hard throughout. No soft spots allowed.",
  },
  {
    number: 5,
    title: "Hygiene & storage",
    description: "Handle with fresh gloves, package separately, and store in the fridge for maximum freshness.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It's Made
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A step-by-step look at our baby-safe biltong process
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <Card 
                key={index} 
                className="relative p-6 text-center"
                data-testid={`card-process-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4 relative z-10">
                  {step.number}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
