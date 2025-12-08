import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check } from "lucide-react";
import productImage from "@assets/generated_images/premium_biltong_product_shot.png";

// todo: remove mock functionality
const products = [
  {
    id: 1,
    name: "Starter Pack",
    subtitle: "Baby Biltong Chews",
    description: "Perfect for first-time parents. 3 individually wrapped sticks, ready for teething.",
    price: "R89",
    badge: "Most Popular",
  },
  {
    id: 2,
    name: "Monthly Teether Bundle",
    subtitle: "10 Sticks + Storage Pouch",
    description: "A month's supply of baby-safe biltong with a reusable hygiene pouch.",
    price: "R249",
    badge: "Best Value",
  },
  {
    id: 3,
    name: "Gift Set",
    subtitle: "Starter Pack + Guide",
    description: "Great for baby showers. Includes 5 sticks and a parent safety guide.",
    price: "R159",
    badge: null,
  },
];

export default function ShopSection() {
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  const handleAddToCart = (productId: number) => {
    setAddedToCart(productId);
    console.log(`Added product ${productId} to cart`);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <section id="shop" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Shop baby-biltong-R-Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the pack that's right for your family
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden flex flex-col"
              data-testid={`card-product-${product.id}`}
            >
              <div className="relative aspect-[4/3] bg-accent/20">
                <img
                  src={productImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <Badge className="absolute top-4 left-4" variant="secondary">
                    {product.badge}
                  </Badge>
                )}
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{product.subtitle}</p>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description}</p>
                
                <div className="flex items-center justify-between gap-4">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <Button
                    className="rounded-full"
                    onClick={() => handleAddToCart(product.id)}
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    {addedToCart === product.id ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Online checkout coming soon. Pre-order now and we'll contact you when ready.
        </p>
      </div>
    </section>
  );
}
