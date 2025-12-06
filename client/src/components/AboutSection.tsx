import { Card } from "@/components/ui/card";
import babyIllustration from "@assets/generated_images/baby_teething_illustration.png";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              What is Billies?
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                Billies is not a snack to eat - it's a <strong className="text-foreground">teething chew</strong> designed 
                specifically for babies who are learning to gnaw.
              </p>
              
              <p>
                Made in collaboration with <strong className="text-foreground">Frankie Fenner Meat Merchants</strong>, 
                Cape Town's ethical butchery, using only grass-fed, pasture-raised beef. The meat is dried 
                extra hard so babies can suck and gnaw safely without biting pieces off.
              </p>
              
              <p>
                With low salt content and no spices, Billies is designed for developing kidneys 
                and sensitive tummies. It follows paediatric feeding guidelines while honoring 
                traditional South African butchery techniques.
              </p>
            </div>

            <Card className="mt-8 p-6 bg-accent/30 border-primary/20">
              <p className="text-sm font-medium text-accent-foreground">
                "This is a teething aid, not a primary food source. Babies gnaw on it for 
                comfort and texture exploration, not nutrition."
              </p>
            </Card>
          </div>

          <div className="order-1 lg:order-2">
            <div className="aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden bg-accent/20">
              <img
                src={babyIllustration}
                alt="Baby teething illustration"
                className="w-full h-full object-cover"
                data-testid="img-about-illustration"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
