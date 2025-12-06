import { Card } from "@/components/ui/card";

export default function BrandStory() {
  return (
    <section id="story" className="py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8">
          Tiny teeth, big tradition
        </h2>
        
        <div className="space-y-6 text-muted-foreground text-lg">
          <p>
            Billies started with a simple observation: South African parents have been giving 
            biltong to teething babies for generations, but regular biltong isn't really designed 
            for tiny mouths.
          </p>
          
          <p>
            As parents ourselves, we wanted to honor this tradition while making it safer. 
            We partnered with <strong className="text-foreground">Frankie Fenner Meat Merchants</strong> - 
            Cape Town's ethical butchery known for their commitment to sourcing from the right farmers, 
            buying the whole animal, and treating every piece with respect.
          </p>
          
          <p>
            Using only grass-fed, pasture-raised beef, we worked together to create 
            a version of biltong specifically adapted for babies - with paediatric feeding 
            principles guiding every decision.
          </p>
          
          <p className="font-medium text-foreground">
            Because every baby deserves a safer way to gnaw.
          </p>
        </div>

        <Card className="mt-12 p-8 bg-accent/30 border-primary/20 text-left">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-shrink-0 w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">FFMM</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">In partnership with Frankie Fenner Meat Merchants</h3>
              <p className="text-sm text-muted-foreground">
                "We find the right farmer. We buy the whole animal. We take it apart with respect. 
                We use every piece we can." - Cape Town's ethical butchery since 2011.
              </p>
              <a 
                href="https://www.ffmm.co.za/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary font-medium mt-2 inline-block"
                data-testid="link-ffmm"
              >
                Visit ffmm.co.za
              </a>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
