import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import { FaSearch, FaDraftingCompass, FaCode, FaRocket } from "react-icons/fa";

const icons = [FaSearch, FaDraftingCompass, FaCode, FaRocket, FaDraftingCompass];

// One list of steps for every screen size: swipeable cards below lg, a
// left/right timeline from lg up. Keep layout differences in the lg: classes so
// the text is only in the HTML once.
const Process = ({ process, tone }) => {
  if (!process) return null;

  return (
    <Section tone={tone} className="overflow-hidden">
      <SectionHeader
        title={process.title}
        description={process.description}
      />

      <div className="relative mt-6 lg:mt-12">
        {/* Timeline line (desktop) */}
        <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-primary/20 lg:block" />

        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:block lg:space-y-4 lg:overflow-visible lg:pb-0">
          {process.steps.map((step, i) => {
            const Icon = icons[i] || FaSearch;
            const isLeft = i % 2 === 0;

            return (
              // The scroll-in animation is desktop only: moving cards vertically
              // inside the mobile swipe area would clip them.
              <div
                key={i}
                className="animate relative w-[85%] shrink-0 snap-start max-lg:!transform-none md:w-[45%] lg:grid lg:w-auto lg:grid-cols-2"
              >
                <div
                  className={`h-full ${
                    isLeft ? "lg:pr-16" : "lg:col-start-2 lg:pl-16"
                  }`}
                >
                  <div className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white p-6 pt-[104px] shadow-sm transition-all duration-500 lg:cursor-pointer lg:pt-6 lg:hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10 opacity-0 transition duration-500 group-hover:opacity-100" />

                    <span className="absolute right-6 top-6 text-sm font-semibold text-primary/40 lg:right-3 lg:top-2">
                      {`0${i + 1}`}
                    </span>

                    <h3 className="relative z-10 mb-4 text-2xl font-semibold lg:mb-2 lg:text-3xl">
                      {step.title}
                    </h3>

                    <div className="mb-6 h-[2px] w-12 bg-primary/70 transition-all duration-300 group-hover:w-full lg:mb-2" />

                    <p className="relative z-10 text-lg text-slate-800">
                      {step.content}
                    </p>
                  </div>
                </div>

                {/* Icon: inside the card on mobile, on the timeline on desktop */}
                <div className="pointer-events-none absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-primary text-white shadow-lg lg:left-1/2 lg:top-0 lg:h-16 lg:w-16 lg:-translate-x-1/2 lg:rounded-2xl lg:shadow-xl">
                  <Icon className="h-6 w-6 lg:h-[22px] lg:w-[22px]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Process;
