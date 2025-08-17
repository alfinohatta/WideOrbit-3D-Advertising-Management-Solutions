import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Link as LinkIcon, Tv, Radio, BarChart3, Gem } from "lucide-react";

const services = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Unified Ad Platform",
    description: "Experience true consolidation. Our single, cohesive platform manages everything from initial pitch to final payment, creating a unified ecosystem for all your media assets.",
  },
  {
    icon: <LinkIcon className="h-8 w-8 text-primary" />,
    title: "Seamless Integrations",
    description: "Unlock efficiency with our intelligent automation and deep integrations, connecting disparate systems for a frictionless workflow that saves time and reduces errors.",
  },
  {
    icon: <Tv className="h-8 w-8 text-primary" />,
    title: "Linear TV Solutions",
    description: "Master the complexities of television advertising with comprehensive tools for managing linear TV traffic, sales, and operations, ensuring maximum value from your broadcast inventory.",
  },
  {
    icon: <Radio className="h-8 w-8 text-primary" />,
    title: "Digital & Radio",
    description: "Stay ahead in the digital age with our advanced solutions for digital advertising and radio broadcasting, designed to meet the evolving needs of modern publishers and creators.",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: "Cross-Platform Analytics",
    description: "Turn data into decisions. Gain invaluable, actionable insights with robust analytics and reporting that span your entire portfolio, from broadcast to digital.",
  },
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: "Payment Automation",
    description: "Accelerate your revenue cycle. Automate complex billing and payment processes to improve cash flow, enhance accuracy, and dramatically reduce manual effort.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Our Services</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">
            Solutions That Drive Business Forward
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our comprehensive suite of tools is engineered to create a single, unified ecosystem for media companies. We tie everything together, from pitch to payment, across digital, linear, and cross-platform advertising.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="group transition-all duration-500 hover:scale-105 hyper-realistic-shadow hover:hyper-realistic-hover-shadow bg-gradient-to-br from-card to-secondary/20 border border-border hover:border-primary/50 rounded-2xl transform-3d">
              <CardHeader className="flex flex-col items-center text-center p-6">
                <div className="mb-4 rounded-full bg-primary/10 p-4 card-glow transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                  {service.icon}
                </div>
                <CardTitle className="font-headline text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-center text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
