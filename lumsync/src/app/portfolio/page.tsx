import Container from "@/components/Container";

export default function PortfolioPage() {
  const items = [
    {
      title: "SaaS Dashboard",
      summary: "Next.js + Postgres + Tailwind. Role-based access and metrics.",
    },
    {
      title: "E-commerce",
      summary: "Headless storefront with Stripe payments and CMS content.",
    },
    {
      title: "Startup Landing",
      summary: "High-perf marketing site with analytics and A/B testing.",
    },
  ];

  return (
    <main className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight">Work</h1>
        <p className="mt-3 max-w-2xl text-foreground/70">
          A few representative projects. Detailed case studies coming soon.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="rounded-xl border border-border/60 p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{item.summary}</p>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
