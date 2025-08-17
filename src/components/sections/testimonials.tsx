import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "WideOrbit's platform has been a game-changer for our ad operations. The level of automation has freed up our teams to focus on strategic growth, increasing our operational efficiency by over 30%.",
    name: "VP of Operations",
    company: "NBCUniversal",
  },
  {
    quote: "The seamless integration between linear and digital has simplified our cross-platform campaigns immensely. WideOrbit is an indispensable partner that helps us deliver unified and powerful results.",
    name: "Director of Ad Sales",
    company: "ABC/Disney",
  },
  {
    quote: "From pitch to payment, WideOrbit delivers. Their platform is robust, reliable, and has directly contributed to a 15% increase in our ad revenue. We couldn't be happier with the results.",
    name: "Chief Operating Officer",
    company: "Paramount",
  },
    {
    quote: "We rely on WideOrbit to manage our complex media operations. Their commitment to innovation and their responsive support team ensure we always stay ahead of the curve in a fast-changing industry.",
    name: "SVP, Technology",
    company: "Fox",
  },
  {
    quote: "The analytics and reporting tools are incredibly powerful. WideOrbit gives us the deep insights we need to optimize our ad inventory and make data-driven decisions with confidence.",
    name: "Head of Analytics",
    company: "AMC Networks",
  },
  {
    quote: "For our radio broadcasting needs, WideOrbit's solutions are unparalleled. The platform is intuitive, flexible, and has significantly streamlined our traffic and billing workflows.",
    name: "Director of Radio Operations",
    company: "Audacy",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
       <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Testimonials</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Trusted by Industry Leaders</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Don't just take our word for it. Hear what our partners have to say about how we've helped them transform their media operations and drive success.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto py-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1 h-full">
                  <Card className="flex h-full flex-col justify-between hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-500 border border-border bg-gradient-to-br from-card to-secondary/20 rounded-2xl transform-3d hover:scale-105">
                    <CardContent className="p-6">
                      <blockquote className="text-lg italic text-foreground before:content-['“'] after:content-['”']">
                        {testimonial.quote}
                      </blockquote>
                      <div className="mt-4 border-t border-border pt-4">
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300" />
          <CarouselNext className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300" />
        </Carousel>
      </div>
    </section>
  );
}
