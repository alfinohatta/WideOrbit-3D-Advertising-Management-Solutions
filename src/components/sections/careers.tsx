import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container perspective-container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Careers</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Shape the Future of Media Technology</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              At WideOrbit, you won't just be building products—you'll be shaping the future of how media is bought and sold. Join a passionate team dedicated to innovation and excellence, where you'll have the opportunity to work on cutting-edge solutions that empower the world's leading media companies.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              We foster a collaborative and inclusive environment where every voice is heard and every contribution matters. We believe that our people are our greatest asset, and we're committed to creating a workplace where you can thrive both personally and professionally.
            </p>
             <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              Explore a career with us and discover a workplace where your talent is nurtured, your ideas are valued, and your potential is limitless. We're looking for talented individuals who are eager to make an impact and grow with us.
            </p>
            <Button asChild size="lg" className="hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-300">
              <Link href="#" target="_blank" rel="noopener noreferrer">View Open Positions</Link>
            </Button>
          </div>
          <Card className="overflow-hidden rounded-2xl hyper-realistic-shadow transition-all duration-500 transform-3d hover:scale-105 hover:hyper-realistic-hover-shadow hover:rotate-y-6 group">
            <CardContent className="p-0 relative">
               <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-white/5 opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <Image
                    src="https://placehold.co/600x400.png"
                    alt="Diverse team collaborating"
                    data-ai-hint="collaboration holographic interface"
                    width={600}
                    height={400}
                    className="mx-auto aspect-video overflow-hidden object-cover object-center sm:w-full"
                />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
