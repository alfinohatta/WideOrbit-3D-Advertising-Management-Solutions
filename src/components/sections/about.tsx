import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container perspective-container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
           <Card className="overflow-hidden rounded-2xl hyper-realistic-shadow transition-all duration-500 transform-3d hover:scale-105 hover:hyper-realistic-hover-shadow hover:-rotate-y-6 group">
            <CardContent className="p-0 relative">
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-white/5 opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
               <Image
                src="https://placehold.co/600x600.png"
                alt="WideOrbit Team"
                data-ai-hint="futuristic office team"
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
            </CardContent>
          </Card>
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">About Us</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Pioneering Media Operations Since 1999</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              Founded in 1999, WideOrbit has been at the forefront of media technology, helping companies thrive by simplifying advertising sales and operations. Our mission is to empower our clients to maximize their revenue and efficiency through a single, unified platform that connects everything from pitch to payment.
            </p>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              We believe in the power of innovation and are relentlessly focused on the future. By embracing automation, data-driven insights, and emerging technologies, we provide our partners with the tools they need to navigate the complexities of the evolving media landscape. Our solutions are designed to be flexible, scalable, and intuitive, ensuring that our clients can adapt and grow.
            </p>
             <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              As a wholly owned subsidiary of Lumine Group (TSXV:LMN), which is majority-owned by the multi-billion dollar public company Constellation Software Inc. (TSX:CSU), we are backed by a legacy of innovation and stability. This empowers us to remain at the forefront of the industry, delivering automation and integration that address the evolving needs of broadcasters, digital publishers, and advertisers worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
