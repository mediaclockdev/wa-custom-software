"use client";

import ClientsSection from "./components/ClientSection";
import PageProcess from "./partials/PageProcess";
import ServiceFeatures from "./partials/ServiceFeatures";
import AboutSection from "./partials/AboutSection";
import Hero from "./service/Hero";

const About = ({ data }) => {
  const { frontmatter } = data;
  const { banner, about, services, process, clients } = frontmatter;

  return (
    <section>
      <Hero banner={banner} variant="about" />
      <AboutSection tone="white" about={about} />
      <ServiceFeatures tone="light" services={services} />
      <PageProcess tone="white" process={process} />
      <ClientsSection tone="light" clients={clients} />
    </section>
  );
};

export default About;
