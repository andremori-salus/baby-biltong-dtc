import { Button } from "@/components/ui/button";
import heroBackground from "@assets/generated_images/soft_pastel_hero_background.png";
import productImage from "@assets/generated_images/premium_biltong_product_shot.png";

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center pt-16"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium text-primary mb-4">
              In partnership with Frankie Fenner Meat Merchants
            </p>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-foreground">Baby-safe biltong</span>
              <br />
              <span className="text-primary">for tiny teeth</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-xl mx-auto lg:mx-0">
              A teething chew made from grass-fed, pasture-raised beef. 
              Low salt, no spices, extra-thick and rock-hard for safe gnawing.
            </p>
            
            <p className="text-sm text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Ethically sourced from Cape Town's finest butchery. Developed using paediatric feeding principles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="rounded-full px-8"
                onClick={() => scrollToSection("#shop")}
                data-testid="button-shop-hero"
              >
                Shop Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8"
                onClick={() => scrollToSection("#safety")}
                data-testid="button-safety-hero"
              >
                Why it's safe
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden shadow-xl">
              <img
                src={productImage}
                alt="baby-biltong-R-Us baby-safe biltong sticks"
                className="w-full h-full object-cover"
                data-testid="img-hero-product"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
