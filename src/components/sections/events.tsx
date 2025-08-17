import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Video } from "lucide-react";
import Link from "next/link";

const events = [
  {
    date: "October 15-17, 2024",
    title: "Keynote: The Future of Unified Ad Sales",
    location: "Future of Broadcasting Conference | New York, NY",
    description: "Join our CEO for a keynote address on the trends shaping the future of media ad sales and operations.",
    icon: <Calendar className="h-4 w-4 text-primary" />,
    link: "#"
  },
  {
    date: "November 5, 2024",
    title: "Webinar: Mastering Cross-Platform Campaigns",
    location: "Live Virtual Event",
    description: "A deep dive into strategies for executing seamless, data-driven advertising campaigns across all platforms.",
    icon: <Video className="h-4 w-4 text-primary" />,
    link: "#"
  },
  {
    date: "On-Demand",
    title: "Product Demo: WO Traffic",
    location: "Watch Anytime",
    description: "Explore the industry's leading traffic and billing solution in this comprehensive, on-demand product tour.",
    icon: <MapPin className="h-4 w-4 text-primary" />,
    link: "#"
  },
];

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Events & Webinars</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Connect With Us, In Person & Online</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From major industry keynotes to insightful webinars and on-demand demos, discover where you can connect with the WideOrbit team and learn about the future of media technology.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-500 hover:scale-105 border border-border hover:border-primary/50 bg-gradient-to-br from-card to-secondary/20 rounded-2xl transform-3d">
              <CardHeader className="p-6">
                <CardTitle className="font-headline">{event.title}</CardTitle>
                 <div className="flex items-center gap-2 pt-2 text-muted-foreground">
                  {event.icon}
                  <p className="text-sm">{event.date}</p>
                </div>
                <CardDescription>
                  {event.location}
                </CardDescription>
                <CardDescription className="pt-2">
                  {event.description}
                </CardDescription>
              </CardHeader>
              <div className="flex-1" />
              <CardFooter className="p-6">
                 <Button asChild variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                  <Link href={event.link}>Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
