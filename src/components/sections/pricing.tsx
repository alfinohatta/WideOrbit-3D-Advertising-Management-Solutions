import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Essential",
    price: "Contact Us",
    description: "Perfect for emerging media companies ready to build a solid foundation. The Essential plan provides the core tools you need to unify your ad sales and operations.",
    features: [
      "Unified Ad Sales Platform",
      "Standard System Integrations",
      "Essential Analytics Dashboard",
      "Dedicated Email & Portal Support",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "Contact Us",
    description: "Our most popular choice for scaling businesses. Unlock advanced automation and integrated workflows to drive efficiency and maximize revenue across platforms.",
    features: [
      "Everything in Essential",
      "Advanced Automation Suite",
      "Integrated Digital & Linear Workflows",
      "Priority Phone & Email Support",
    ],
    cta: "Request a Demo",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    description: "The ultimate solution for large-scale media corporations. Gain unparalleled control with bespoke integrations, cross-platform capabilities, and a dedicated success team.",
    features: [
      "Everything in Professional",
      "Full Cross-Platform Solutions",
      "Custom API Access & Integrations",
      "Dedicated Strategic Account Manager",
    ],
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Pricing</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Flexible Plans for Every Team</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our pricing is designed to be as scalable and flexible as our platform. Whether you're a local broadcaster or a global media enterprise, we have a solution crafted to fit your unique needs and accelerate your success.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col transition-all duration-500 hover:scale-105 border bg-gradient-to-br from-card to-secondary/20 rounded-2xl transform-3d ${tier.popular ? 'border-primary hyper-realistic-shadow hover:hyper-realistic-hover-shadow' : 'hyper-realistic-shadow hover:hyper-realistic-hover-shadow'}`}>
              <CardHeader className="text-center pt-8 p-6">
                {tier.popular && (
                   <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground card-glow">
                    Most Popular
                  </div>
                )}
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <CardDescription className="text-muted-foreground">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 p-6">
                <div className="text-center text-4xl font-bold font-headline mb-6 text-foreground">{tier.price}</div>
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6">
                 <Button asChild className="w-full hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-300" variant={tier.popular ? "default" : "outline"}>
                   <Link href="#contact">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
