import { Card } from "@/components/ui/card";
import { AlertTriangle, Eye, Baby } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const safetyReminders = [
  {
    icon: Eye,
    text: "Always supervise baby while chewing",
  },
  {
    icon: AlertTriangle,
    text: "Inspect each stick before giving it to baby",
  },
  {
    icon: Baby,
    text: "Not for babies who are not ready for solids or have chewing/swallowing concerns",
  },
];

const faqs = [
  {
    question: "From what age can my baby use Billies?",
    answer: "Billies is designed for babies who are ready for solids and showing signs of teething, typically around 6+ months. Always consult your paediatrician before introducing any new foods or teething aids. Look for signs like sitting up with minimal support, showing interest in food, and the ability to bring objects to mouth.",
  },
  {
    question: "Is it salty?",
    answer: "Billies contains significantly less salt than regular biltong - only 0.5-1% salt by weight, resulting in under 400mg sodium per 100g. This is carefully formulated to be safe for developing kidneys while still preserving the meat effectively.",
  },
  {
    question: "Can my baby swallow pieces?",
    answer: "The rock-hard, extra-thick texture is specifically designed so babies cannot bite, tear, or break off pieces. They can only suck and gnaw on it. However, always supervise your baby and inspect each stick before use. If a stick becomes soft or damaged, discard it immediately.",
  },
  {
    question: "How do I store it?",
    answer: "Store Billies in the refrigerator in an airtight container or resealable bag. Properly stored, it will last 2-3 weeks refrigerated. Do not freeze. Always check for any signs of mould or unusual odours before giving to baby.",
  },
  {
    question: "Is this the same as normal biltong?",
    answer: "No. Billies is fundamentally different from regular biltong in several ways: it's cut much thicker (25-30mm), dried until rock-hard, uses very lean cuts with no fat, contains minimal salt, and has absolutely no spices, sugar, or additives. Regular biltong is not safe for babies.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            For parents, from parents
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about using Billies safely
          </p>
        </div>

        <Card className="p-6 mb-8 bg-accent/30 border-primary/20">
          <h3 className="font-semibold mb-4">Safety Reminders</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {safetyReminders.map((reminder, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3"
                data-testid={`reminder-${index}`}
              >
                <reminder.icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-accent-foreground">{reminder.text}</span>
              </div>
            ))}
          </div>
        </Card>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-lg px-6 bg-card"
              data-testid={`faq-item-${index}`}
            >
              <AccordionTrigger className="text-left font-medium py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
