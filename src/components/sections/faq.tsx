import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of media does WideOrbit support?",
    answer: "WideOrbit's platform is designed to be truly cross-platform. We support digital, linear TV, radio, and other media formats, allowing you to manage all your advertising operations from a single, unified system."
  },
  {
    question: "How does WideOrbit's automation improve workflows?",
    answer: "Our focus on automation helps to eliminate manual tasks, reduce errors, and speed up processes from sales and traffic to billing and analytics. This allows your team to focus on more strategic initiatives and revenue-generating activities."
  },
    {
    question: "What makes WideOrbit different from other media operations platforms?",
    answer: "Our key differentiator is our truly unified platform. While competitors often patch together acquired technologies, our solutions are built from the ground up to work together seamlessly. This results in a more stable, efficient, and user-friendly experience that eliminates data silos and streamlines your entire operation from pitch to payment."
  },
  {
    question: "Can WideOrbit integrate with our existing systems?",
    answer: "Yes. We offer a wide range of standard integrations with various third-party systems. For unique requirements, our Enterprise plan includes options for custom integrations and API access to ensure seamless connectivity with your existing tech stack."
  },
  {
    question: "How does WideOrbit ensure the security of our data?",
    answer: "Data security is our top priority. We employ multi-layered security protocols, including end-to-end encryption, regular security audits, and compliance with industry-leading standards like SOC 2 to ensure your data is always protected. Our infrastructure is designed for resilience and confidentiality."
  },
    {
    question: "What is the typical implementation timeline for a new client?",
    answer: "The implementation timeline varies depending on the complexity of your needs and the plan you select. An Essential plan can be up and running in a matter of weeks, while a full Enterprise deployment with custom integrations is a more collaborative, phased process. We work closely with you to define a clear timeline that meets your business goals."
  },
  {
    question: "What kind of support do you offer?",
    answer: "We provide comprehensive support tailored to your needs. Our support packages range from standard email support for our Essential plan to priority phone support and dedicated strategic account managers for our Professional and Enterprise clients, ensuring you always have the help you need."
  },
    {
    question: "Who are Lumine Group and Constellation Software Inc.?",
    answer: "WideOrbit is a wholly owned subsidiary of Lumine Group (TSXV:LMN), a publicly-traded Canadian company. Lumine Group's majority shareholder is Constellation Software Inc. (TSX:CSU), a multi-billion dollar public company. This structure provides us with exceptional financial stability and long-term growth potential."
  },
];

export default function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-transparent">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium border border-border">FAQ</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Find answers to common questions about our platform, services, and security. If you don't find what you're looking for, feel free to reach out to our team.
          </p>
        </div>
        <div className="py-12">
          <Accordion type="single" collapsible className="w-full rounded-2xl bg-gradient-to-br from-card to-secondary/20 p-6 border border-border hyper-realistic-shadow hover:hyper-realistic-hover-shadow transition-all duration-500">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-border/50 last:border-b-0">
                <AccordionTrigger className="font-headline text-lg text-left hover:text-primary transition-colors hover:no-underline text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
