import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import Image from "next/image";

// Cards across: 2 on mobile, 3 on tablet, 4 on desktop (--card is one card's width).
// Speed: --marquee-time is how long one full loop takes; lower is faster.
const LogoRow = ({ logos, copy = false }) => (
  <ul
    aria-hidden={copy || undefined}
    style={{ width: `calc(${logos.length} * var(--card))` }}
    className={`flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
      copy ? "motion-reduce:hidden" : ""
    }`}
  >
    {logos.map((logo) => (
      <li key={logo.image} className="min-w-0 flex-1 px-2 py-1 lg:px-3">
        <div className="flex h-28 items-center justify-center rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:h-36 lg:p-6">
          <div className="relative h-full w-full">
            <Image
              src={logo.image}
              alt={copy ? "" : logo.name}
              fill
              sizes="(max-width: 767px) 50vw, 300px"
              className="object-contain"
            />
          </div>
        </div>
      </li>
    ))}
  </ul>
);

// Client logo slider below the hero. Logos come from trusted_by in content/_index.md;
// keep at least four so the row fills the screen. The second row is a copy, hidden from
// screen readers, that makes the loop seamless.
const TrustedBy = ({ trustedBy, tone }) => {
  if (!trustedBy?.logos?.length) return null;
  const { title, description, logos } = trustedBy;

  return (
    <Section tone={tone}>
      <SectionHeader title={title} description={description} />

      <div className="group flex overflow-hidden [--card:50%] [--marquee-time:16s] [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto md:[--card:33.3333%] md:[--marquee-time:22s] lg:[--card:25%] lg:[--marquee-time:28s]">
        <LogoRow logos={logos} />
        <LogoRow logos={logos} copy />
      </div>
    </Section>
  );
};

export default TrustedBy;
