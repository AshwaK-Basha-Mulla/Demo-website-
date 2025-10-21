import Container from "@/components/Container";

export default function ServicesPage() {
  const services = [
    {
      title: "Websites",
      bullets: [
        "Marketing websites, blogs, docs",
        "Headless CMS (Sanity/Contentful)",
        "SEO, analytics, performance",
      ],
    },
    {
      title: "Web Applications",
      bullets: [
        "MVPs and production apps",
        "Auth, payments, dashboards",
        "APIs, databases, integrations",
      ],
    },
    {
      title: "Support & Growth",
      bullets: [
        "Maintenance & improvements",
        "Performance & accessibility",
        "A/B testing & experimention",
      ],
    },
  ];

  return (
    <main className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
        <p className="mt-3 max-w-2xl text-foreground/70">
          We ship robust, maintainable software using proven tools. Transparent process, clear
          timelines, and high-quality results.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((svc) => (
            <div key={svc.title} className="rounded-xl border border-border/60 p-6">
              <h3 className="text-lg font-semibold">{svc.title}</h3>
              <ul className="mt-3 list-inside list-disc text-sm text-foreground/70">
                {svc.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
