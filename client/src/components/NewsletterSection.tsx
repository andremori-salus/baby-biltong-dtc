import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Mail } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Newsletter signup:", email);
      setSubmitted(true);
      setEmail("");
      // todo: remove mock functionality - connect to real email service
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-accent/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Mail className="h-8 w-8 text-primary" />
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Get baby feeding tips & updates
        </h2>
        
        <p className="text-muted-foreground mb-8">
          Join our community of parents. We'll send you safety tips, recipes, and updates when 
          new products are available.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-2 text-primary font-medium">
            <Check className="h-5 w-5" />
            Thanks for signing up! We'll be in touch.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 rounded-full"
              data-testid="input-newsletter-email"
            />
            <Button 
              type="submit" 
              className="rounded-full px-8"
              data-testid="button-newsletter-submit"
            >
              Subscribe
            </Button>
          </form>
        )}

        <p className="text-xs text-muted-foreground mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
