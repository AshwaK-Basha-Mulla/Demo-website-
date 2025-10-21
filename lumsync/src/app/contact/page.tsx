"use client";

import { useState } from "react";
import Container from "@/components/Container";
import { Button } from "@/components/Button";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(formData: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: { "content-type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch (e) {
      setStatus("error");
    }
  }

  return (
    <main className="py-16">
      <Container className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
        <p className="mt-3 text-foreground/70">
          Tell us about your project. We usually reply within one business day.
        </p>

        <form
          action={handleSubmit}
          className="mt-8 grid gap-4 rounded-xl border border-border/60 p-6"
        >
          <div>
            <label className="text-sm text-foreground/80">Name</label>
            <input
              name="name"
              required
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-sm text-foreground/80">Email</label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-sm text-foreground/80">Message</label>
            <textarea
              name="message"
              rows={5}
              required
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send message"}
            </Button>
            {status === "success" && (
              <span className="text-sm text-green-600">Thanks! We’ll be in touch.</span>
            )}
            {status === "error" && (
              <span className="text-sm text-red-600">Something went wrong. Try again.</span>
            )}
          </div>
        </form>
      </Container>
    </main>
  );
}
