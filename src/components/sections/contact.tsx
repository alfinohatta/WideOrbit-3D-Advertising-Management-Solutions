import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">Contact Us</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Let's Connect and Build the Future</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Whether you have a question about our features, want to explore a partnership, or are ready to see our platform in action, we're here to help. Fill out the form to get in touch with our expert team, and we'll respond promptly to discuss how we can revolutionize your media operations together.
            </p>
            <div className="space-y-2 pt-4">
                <h3 className="font-headline text-lg font-semibold text-foreground">Our Global Headquarters</h3>
                <p className="text-muted-foreground">Located in the vibrant heart of San Francisco, our headquarters at 1160 Battery Street is where innovation thrives. Feel free to reach out to our corporate office for any inquiries.</p>
                <p className="text-muted-foreground">Phone: +1.415.675.6700</p>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl bg-gradient-to-br from-card to-secondary/20 p-8 border border-border hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-500">
            <form className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" placeholder="John" className="bg-background/50 focus:bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" placeholder="Doe" className="bg-background/50 focus:bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" className="bg-background/50 focus:bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px] bg-background/50 focus:bg-background" />
              </div>
              <Button type="submit" className="w-full hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-300">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}