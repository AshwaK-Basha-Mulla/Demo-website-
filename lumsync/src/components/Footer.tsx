import Link from "next/link";
import Container from "@/components/Container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border/60 bg-background/60">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <Link href="/" className="font-semibold tracking-tight">
            <span className="text-lg">
              <span className="text-foreground">LÜM</span>
              <span className="text-primary">SYNC</span>
            </span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-foreground/70">
            Modern websites and web apps built with performance, accessibility, and
            longevity in mind.
          </p>
        </div>
        <div className="flex gap-8">
          <div>
            <h4 className="text-sm font-semibold text-foreground">Company</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-foreground/80 hover:text-foreground">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-foreground/80 hover:text-foreground">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/80 hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="mailto:hello@lumsync.dev" className="text-foreground/80 hover:text-foreground">
                  hello@lumsync.dev
                </a>
              </li>
              <li className="text-foreground/60">Mon–Fri, 9am–6pm (UTC)</li>
            </ul>
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-sm text-foreground/60">© {year} LÜMSYNC. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
