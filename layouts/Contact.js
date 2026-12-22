"use client";

import config from "@config/config.json";
import { telHref } from "@lib/utils/phone";
import { markdownify } from "@lib/utils/textConverter";
import { motion } from "framer-motion";
import { FaClock, FaPhoneAlt } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import EnquiryForm from "./partials/EnquiryForm";
import Expertise from "./partials/Expertise";

const InfoCard = ({ Icon, title, children }) => (
  <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 md:flex-col md:gap-3 md:text-center lg:p-6">
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
      <Icon aria-hidden="true" size={22} />
    </span>
    <div>
      <h2 className="mb-1 text-xl font-semibold text-gray-900">{title}</h2>
      <div className="text-base leading-relaxed text-gray-600">{children}</div>
    </div>
  </div>
);

const linkClass = "transition-colors duration-300 hover:text-primary";

const Contact = ({ data }) => {
  const { banner, services, enquiry, contact_info } = data.frontmatter;
  const { phone, email, google_business_profile } = config.contact_info;

  const [titleStart, titleEnd] = banner.title.split(/<br\s*\/?>/i);

  return (
    <>
      <section className="section !pb-0">
        <div className="container">
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="text-4xl font-bold leading-[1.1] text-gray-900 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              {titleStart}
              <span className="bg-gradient-to-r from-primary to-secondary bg-[length:200%_100%] bg-clip-text pb-2 text-transparent">
                {titleEnd}
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              {banner.description}
              <br />
              <span className="font-semibold text-primary">
                {banner.highlight}
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      <EnquiryForm
        tone="white"
        enquiry={enquiry}
        serviceOptions={enquiry.services}
        requirePhone={false}
      >
        <div className="mb-4 grid gap-3 md:grid-cols-3 md:gap-4">
          <InfoCard Icon={MdLocationOn} title="Office Address">
            <a
              href={google_business_profile}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {markdownify(contact_info.address, "span")}
            </a>
          </InfoCard>
          <InfoCard Icon={FaClock} title="Business Hours">
            {markdownify(contact_info.business_hours, "span")}
          </InfoCard>
          <InfoCard Icon={FaPhoneAlt} title="Contact">
            <a href={telHref(phone)} className={linkClass}>
              {phone}
            </a>
            <br />
            <a href={`mailto:${email}`} className={linkClass}>
              {/* On narrow cards, wrap after the @ */}
              {email.split("@")[0]}@<wbr />
              {email.split("@")[1]}
            </a>
          </InfoCard>
        </div>
      </EnquiryForm>

      {/* Same section as the homepage; links come from content/contact.md */}
      <Expertise
        tone="light"
        expertise={{ title: "How Can We Help You?", list: services }}
      />
    </>
  );
};

export default Contact;
