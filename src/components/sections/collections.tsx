import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const characters = [
  {
    name: "The Strategist",
    role: "Pitch & Proposal Automation",
    image: "https://placehold.co/400x400.png",
    hint: "hologram businessman thinking"
  },
  {
    name: "The Conductor",
    role: "Order Management",
    image: "https://placehold.co/400x400.png",
    hint: "hologram woman orchestra"
  },
  {
    name: "The Amplifier",
    role: "Digital Advertising",
    image: "https://placehold.co/400x400.png",
    hint: "glowing man megaphone"
  },
  {
    name: "The Analyst",
    role: "Data & Analytics",
    image: "https://placehold.co/400x400.png",
    hint: "glowing woman chart"
  },
  {
    name: "The Broadcaster",
    role: "Linear TV & Radio",
    image: "https://placehold.co/400x400.png",
    hint: "glowing man satellite"
  },
  {
    name: "The Collector",
    role: "Billing & Payments",
    image: "https://placehold.co/400x400.png",
    hint: "glowing robot coins"
  },
];

export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container perspective-container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">3D Showcase</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Meet Our Solution Avatars</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Each character represents a core aspect of our platform, brought to life. Interact with them to learn more.
          </p>
        </div>
        <div className="mx-auto grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10">
          {characters.map((character, i) => (
            <Card key={character.name} className="group overflow-hidden rounded-2xl hyper-realistic-shadow transition-all duration-500 transform-3d hover:hyper-realistic-hover-shadow hover:-translate-y-4 hover:scale-105 border border-border hover:border-primary/50"
              style={{'--tw-rotate-y': `${i % 2 === 0 ? '6deg' : '-6deg'}`,'transform': 'rotateY(var(--tw-rotate-y))'} as React.CSSProperties}
            >
              <CardContent className="p-0 relative bg-gradient-to-br from-card via-card to-accent/20">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <Image
                  src={character.image}
                  alt={`3D Character: ${character.name}`}
                  data-ai-hint={character.hint}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </CardContent>
              <CardFooter className="flex flex-col items-start p-4 bg-card/80 backdrop-blur-sm border-t border-border">
                  <CardTitle className="font-headline text-xl text-foreground group-hover:text-primary transition-colors duration-300">{character.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{character.role}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}