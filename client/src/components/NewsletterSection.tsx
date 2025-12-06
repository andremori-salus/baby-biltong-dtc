import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Mail, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribeMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", { email });
      return response.json();
    },
    onSuccess: (data) => {
      setMessage(data.message || "Thanks for signing up!");
      setEmail("");
    },
    onError: (error: Error) => {
      setMessage(error.message || "Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      subscribeMutation.mutate(email);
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

        {subscribeMutation.isSuccess ? (
          <div className="flex items-center justify-center gap-2 text-primary font-medium">
            <Check className="h-5 w-5" />
            {message}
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
              disabled={subscribeMutation.isPending}
            />
            <Button 
              type="submit" 
              className="rounded-full px-8"
              data-testid="button-newsletter-submit"
              disabled={subscribeMutation.isPending}
            >
              {subscribeMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Subscribe"
              )}
            </Button>
          </form>
        )}

        {subscribeMutation.isError && (
          <p className="text-sm text-destructive mt-4">{message}</p>
        )}

        <p className="text-xs text-muted-foreground mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
