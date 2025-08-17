import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function Hero() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container perspective-container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">
                The Future of Media Business is Here
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                WideOrbit makes it easier for media companies to do more business. 
                Explore our solutions through an immersive 3D experience.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-300">
                <Link href="#services">Discover Solutions</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                 <Link href="#contact">Request Demo</Link>
              </Button>
            </div>
          </div>
          <Card className="overflow-hidden rounded-2xl hyper-realistic-shadow transition-all duration-500 transform-3d hover:scale-105 hover:hyper-realistic-hover-shadow hover:-rotate-y-6 group">
            <CardContent className="p-0 relative">
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-white/5 opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
               <Image
                src="https://placehold.co/600x400.png"
                alt="3D Character representing media solutions"
                data-ai-hint="holographic media interface"
                width={600}
                height={400}
                className="h-full w-full object-cover"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}