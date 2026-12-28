import { DISCOVERY_CALL_LINK } from "@/lib/site";

// One path, everywhere: a discovery call. The self-serve build button that used to sit beside it was
// removed Dec 28 2026, on David's call.

type Size = "md" | "lg";

const primary: Record<Size, string> = {
  md: "inline-block bg-brand text-white px-8 py-3 rounded font-semibold hover:bg-brand-dark transition",
  lg: "inline-block bg-brand text-white px-10 py-4 rounded font-semibold text-lg hover:bg-brand-dark transition",
};

export function BookCall({ size = "md" }: { size?: Size }) {
  return (
    <a
      href={DISCOVERY_CALL_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={primary[size]}
    >
      Book a Discovery Call
    </a>
  );
}

/** The closing section every interior page ends on. */
export function ClosingCta({
  heading = "Ready to Meet Your AI Real Estate Agent?",
  body = "Book a discovery call and we will show you exactly how it would be configured for your business.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section id="book-demo" className="grid-dark-section py-24 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-widest text-brand-tint font-semibold mb-4">
          Get Started
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{heading}</h2>
        <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-3xl mx-auto">
          {body}
        </p>
        <BookCall size="lg" />
      </div>
    </section>
  );
}
