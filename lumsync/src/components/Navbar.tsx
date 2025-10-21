import Link from "next/link";
import Container from "@/components/Container";
import { Button } from "@/components/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          <span className="text-xl">
            <span className="text-foreground">LÜM</span>
            <span className="text-primary">SYNC</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/services" className="text-sm text-foreground/80 hover:text-foreground">
            Services
          </Link>
          <Link href="/portfolio" className="text-sm text-foreground/80 hover:text-foreground">
            Portfolio
          </Link>
          <Link href="/contact" className="text-sm text-foreground/80 hover:text-foreground">
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="primary">
            Start a Project
          </Button>
        </div>
      </Container>
    </header>
  );
}
