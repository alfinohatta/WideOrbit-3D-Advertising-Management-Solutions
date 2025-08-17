import Image from "next/image";

const partners = [
  { name: "NBCUniversal", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "ABC/Disney", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "Fox", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "Paramount", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "AMC", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "TelevisaUnivision", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "Audacy", logo: "https://placehold.co/150x60.png", hint: "company logo" },
];

export default function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Our Valued Partners</h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            We're proud to work with the leading names in the media industry.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 items-center justify-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center transition-transform duration-300 hover:scale-125 hover:drop-shadow-[0_0_15px_hsl(var(--primary)/0.6)]">
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                data-ai-hint={partner.hint}
                width={150}
                height={60}
                className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
