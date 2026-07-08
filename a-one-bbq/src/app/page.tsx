import Link from "next/link";
import Container from "@/components/ui/Container";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-light/40 via-bg/60 to-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
        <Container className="relative z-10 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/80 px-4 py-1.5 text-xs text-text-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Authentic Charcoal Grill
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight text-text sm:text-6xl lg:text-7xl">
              A-One{" "}
              <span className="text-accent">BBQ</span> Corner
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Where every bite tells a story of fire, flavor, and tradition.
              Fresh ingredients grilled to perfection over natural charcoal.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded bg-accent px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                View Menu
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/location"
                className="inline-flex items-center gap-2 rounded border-2 border-accent px-8 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
              >
                Find Us
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-text">
            Our Specialties
          </h2>
          <p className="mt-2 text-text-muted">
            Hand-picked favorites that define our kitchen
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Sekuwa",
              desc: "Tender meat marinated in traditional spices, grilled over natural charcoal for that irresistible smoky flavor.",
              price: "from NPR 200",
            },
            {
              title: "Momo",
              desc: "Handcrafted dumplings filled with premium meats, steamed or fried to golden perfection.",
              price: "from NPR 120",
            },
            {
              title: "Biryani",
              desc: "Fragrant basmati layered with spiced chicken, slow-cooked to aromatic perfection.",
              price: "from NPR 180",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-lg border border-border bg-bg-elevated p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="font-display text-xl font-bold text-text group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.desc}
              </p>
              <p className="mt-4 text-sm font-semibold text-accent">
                {item.price}
              </p>
            </div>
          ))}
        </div>
      </Container>

      <section className="border-y border-border bg-accent-light">
        <Container className="py-16 text-center">
          <h2 className="font-display text-3xl font-bold text-text">
            Ready to Order?
          </h2>
          <p className="mt-2 text-text-muted">
            Minimum order of NPR 2,000 for checkout. Pickup &amp; delivery available.
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded bg-accent px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Start Your Order
          </Link>
        </Container>
      </section>
    </>
  );
}