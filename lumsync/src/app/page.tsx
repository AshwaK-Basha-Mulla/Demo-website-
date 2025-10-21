import { Button } from "@/components/Button";
import Container from "@/components/Container";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 subtle-gradient" />
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Build. Launch. Scale.
            </h1>
            <p className="mt-4 max-w-xl text-base text-foreground/70 sm:text-lg">
              LÜMSYNC crafts high-performance websites and web applications using
              modern tech stacks. From MVP to production, we partner with you end-to-end.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Start a Project</Button>
              <Button href="/services" variant="secondary">
                Our Services
              </Button>
            </div>
            <p className="mt-8 text-xs text-foreground/60">
              React • Next.js • TypeScript • Tailwind • Node • PostgreSQL • AWS/Vercel
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <ul className="grid gap-4 text-sm">
              <li className="flex items-center justify-between">
                <span className="text-foreground/80">Custom Websites</span>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">2–6 weeks</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-foreground/80">Web Apps / MVPs</span>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">4–12 weeks</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-foreground/80">Ongoing Support</span>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">Monthly</span>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight">What we do</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Design to Code",
                desc: "We turn your ideas or Figma files into responsive, accessible interfaces.",
              },
              {
                title: "Modern Stacks",
                desc: "Next.js, TypeScript, Tailwind, Node, PostgreSQL, and cloud-native hosting.",
              },
              {
                title: "Support",
                desc: "Reliable maintenance, performance tuning, and iterative improvements.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border/60 p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Let’s build something great</h2>
            <p className="mt-3 text-foreground/70">
              Tell us about your project and timelines. We’ll respond within 1 business day.
            </p>
          </div>
          <div className="md:text-right">
            <Button href="/contact">Contact us</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
