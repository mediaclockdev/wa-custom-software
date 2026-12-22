import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

const ROWS = 6;

// One drifting line of service names. The text is drawn by CSS from data-text, so this
// decoration adds no repeated copy to the HTML that Google and screen readers get.
const BackgroundRow = ({ services, index }) => {
  const start = (index * 2) % services.length;
  const text = [...services.slice(start), ...services.slice(0, start)]
    .map((service) => `${service}   •   `)
    .join("");
  const half =
    "shrink-0 animate-marquee whitespace-pre motion-reduce:animate-none before:content-[attr(data-text)]";
  const direction = index % 2 ? "[animation-direction:reverse]" : "";

  return (
    <div
      className="flex"
      style={{ "--marquee-time": `${90 + index * 8}s` }}
    >
      <span data-text={text} className={`${half} ${direction}`} />
      <span data-text={text} className={`${half} ${direction}`} />
    </div>
  );
};

// Full-width call to action. Content comes from discovery in content/_index.md.
const DiscoverySession = ({ discovery }) => {
  if (!discovery) return null;
  const { title, description, button, services = [] } = discovery;

  return (
    <section className="relative isolate overflow-hidden bg-navy">
      {services.length > 0 && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 flex select-none flex-col justify-around py-4 text-3xl font-semibold tracking-tight text-white/[0.13] md:text-4xl lg:text-5xl"
        >
          {Array.from({ length: ROWS }, (_, i) => (
            <BackgroundRow key={i} services={services} index={i} />
          ))}
        </div>
      )}

      {/* Fades the moving text out behind the heading so it stays easy to read */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,theme(colors.navy)_35%,theme(colors.navy/60%)_50%,transparent_68%)]"
      />

      <div className="container flex min-h-[340px] flex-col items-center justify-center py-10 text-center lg:min-h-[400px]">
        <h2 className="max-w-3xl [text-wrap:balance] text-[2rem] font-semibold leading-[1.1] tracking-tight text-white md:text-[2.5rem] lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-xl [text-wrap:balance] text-lg text-white/80">{description}</p>
        )}
        <Link
          href={button.href}
          className="group mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-white py-1 pl-6 pr-1 text-lg font-semibold text-primary shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {button.label}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-white transition-transform duration-300 group-hover:translate-x-0.5">
            <FaArrowRight aria-hidden="true" size={16} />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default DiscoverySession;
