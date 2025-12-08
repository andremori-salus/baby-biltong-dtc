import { Button } from "@/components/ui/button";
import { SiInstagram } from "react-icons/si";

const footerLinks = [
  { label: "Safety", href: "#safety" },
  { label: "How It's Made", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Shop", href: "#shop" },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <a 
              href="#" 
              className="text-2xl font-bold text-primary inline-block mb-4"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              data-testid="link-footer-home"
            >
              baby-biltong-R-Us
            </a>
            <p className="text-sm text-muted-foreground">
              Baby-safe biltong for tiny teeth.<br />
              A safer way to gnaw.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Button
                  key={link.href}
                  variant="ghost"
                  size="sm"
                  className="justify-start px-0"
                  onClick={() => scrollToSection(link.href)}
                  data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => console.log("Instagram clicked")}
              data-testid="button-instagram"
              aria-label="Follow us on Instagram"
            >
              <SiInstagram className="h-4 w-4" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Contact: hello@baby-biltong-r-us.co.za
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            baby-biltong-R-Us is a teething aid and not a primary food source. Always consult your paediatrician 
            before introducing any new foods or teething aids to your baby. Always supervise your baby 
            while using any teething product.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            &copy; {new Date().getFullYear()} baby-biltong-R-Us. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
