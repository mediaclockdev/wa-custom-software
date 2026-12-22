import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import { FaAws } from "react-icons/fa6";
import {
  SiAppstore,
  SiFirebase,
  SiGoogleads,
  SiGooglecloud,
  SiGoogleplay,
  SiMeta,
  SiWoo,
  SiWordpress,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

// Names used in platforms.list (content/_index.md) and their logo and brand colour.
const LOGOS = {
  AWS: [FaAws, "#FF9900"],
  "Microsoft Azure": [VscAzure, "#0078D4"],
  "Google Cloud": [SiGooglecloud, "#4285F4"],
  Firebase: [SiFirebase, "#DD2C00"],
  "Apple App Store": [SiAppstore, "#0D96F6"],
  "Google Play": [SiGoogleplay, "#01875F"],
  WordPress: [SiWordpress, "#21759B"],
  WooCommerce: [SiWoo, "#96588A"],
  "Google Ads": [SiGoogleads, "#4285F4"],
  Meta: [SiMeta, "#0467DF"],
};

const Platforms = ({ platforms, tone }) => {
  if (!platforms?.list?.length) return null;

  return (
    <Section tone={tone}>
      <SectionHeader
        title={platforms.title}
        description={platforms.description}
        animate={false}
      />

      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-5">
        {platforms.list.map((name) => {
          const [Icon, color] = LOGOS[name] || [];
          return (
            <li
              key={name}
              className="group flex min-h-[108px] flex-col items-center justify-center gap-2 bg-white px-3 py-4 text-center lg:min-h-[130px]"
            >
              {Icon && (
                <Icon
                  aria-hidden="true"
                  style={{ color }}
                  className="h-10 w-10 transition-transform duration-300 group-hover:scale-110 lg:h-12 lg:w-12"
                />
              )}
              <span className="text-base font-semibold leading-tight text-gray-800">
                {name}
              </span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};

export default Platforms;
