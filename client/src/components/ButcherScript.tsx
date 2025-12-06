import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const butcherScript = `Hi, I'd like to order biltong specifically for a teething baby.

Please use silverside or topside only - the leanest cuts you have, with ALL visible fat trimmed off completely.

Cut the strips EXTRA THICK: about 25-30mm thick and 20-25mm wide. Much thicker than your normal biltong.

For seasoning, I need VERY LOW SALT - only about 0.5-1% of the meat weight. That's roughly 5-10g of salt per 1kg of meat. Use brown vinegar, but NO spices at all - no coriander, no pepper, no chili, no sugar, no MSG, no nitrates.

Please dry it completely until it's rock-hard throughout - no soft spots at all. This usually takes 7-10+ days depending on conditions.

When it's ready, please handle it with fresh gloves and package it separately from your regular biltong to avoid cross-contamination with spices.

Thank you - this is specifically designed as a safe teething chew for my baby, so the extra care really matters.`;

export default function ButcherScript() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(butcherScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.log("Failed to copy text");
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            The exact script for your butcher
          </h2>
          <p className="text-lg text-muted-foreground">
            Want to make baby-safe biltong at home? Use this script when ordering from your local butcher.
          </p>
        </div>

        <Card className="p-6 lg:p-8 bg-card border-primary/20 relative">
          <Button
            variant="outline"
            size="sm"
            className="absolute top-4 right-4"
            onClick={handleCopy}
            data-testid="button-copy-script"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </>
            )}
          </Button>

          <pre className="font-mono text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed pr-20">
            {butcherScript}
          </pre>
        </Card>
      </div>
    </section>
  );
}
