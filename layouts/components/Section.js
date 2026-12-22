// Every page section goes through this, so backgrounds and spacing stay the same
// across the site. The page picks the tone: <TrustedBy tone="light" />. Section components
// pass it on here, and white is used when a page sets none. See "Theme" in CLAUDE.md.
const TONES = {
  white: "bg-white",
  light: "bg-theme-light",
  navy: "bg-navy text-white",
};

const Section = ({ tone = "white", className = "", children, ...props }) => (
  <section className={`py-8 ${TONES[tone]} ${className}`} {...props}>
    <div className="container">{children}</div>
  </section>
);

export default Section;
