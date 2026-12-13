import { calculateDuration, formatMonth } from "@/utils/time";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import usePageTitle from "@/hooks/usePageTitle";
import { educationData, resumeData } from "@/data/resume";

type TimelineEntryProps = {
  title: string;
  organization: string;
  logo: string;
  logoFullBleed?: boolean;
  dates: string;
  location: string;
  bullets: string[];
};

const TimelineEntry = ({ title, organization, logo, logoFullBleed, dates, location, bullets }: TimelineEntryProps) => (
  <article className="grid gap-5 py-10 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
    <div className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-navy-700/60 ${logoFullBleed ? "" : "bg-white p-2"}`}>
      <img src={logo} alt={`${organization} logo`} className={`h-full w-full ${logoFullBleed ? "object-cover" : "object-contain"}`} />
    </div>

    <div>
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <div>
          <h3 className="text-xl font-medium text-navy-200">{title}</h3>
          <p className="mt-0.5 text-gold-400">{organization}</p>
        </div>
        <div className="shrink-0 font-mono text-xs leading-relaxed text-navy-500 md:text-right">
          <p>{dates}</p>
          <p>{location}</p>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 leading-relaxed text-navy-300">
            <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-gold-400/70" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const formatRange = (start: string, end: string) => {
  const duration = calculateDuration(start, end);
  return `${formatMonth(start)} – ${formatMonth(end)}${duration ? ` · ${duration}` : ""}`;
};

const Resume = () => {
  usePageTitle("Resume");

  return (
    <div className="px-6 pt-36 pb-24">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="Experience"
          title="Resume"
          description="My professional journey in software engineering and AI research."
        />

        <section aria-labelledby="experience-heading" className="mb-20">
          <h2 id="experience-heading" className="display text-3xl text-navy-200">Experience</h2>
          <div className="mt-4 divide-y divide-navy-800 border-t border-navy-800">
            {/* Entries are listed most recent first */}
            {resumeData.map((item) => (
              <Reveal key={`${item.institution}-${item.startDate}`}>
                <TimelineEntry
                  title={item.title}
                  organization={item.institution}
                  logo={item.logo}
                  logoFullBleed={item.logoFullBleed}
                  dates={formatRange(item.startDate, item.endDate)}
                  location={item.location}
                  bullets={item.description}
                />
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className="display text-3xl text-navy-200">Education</h2>
          <div className="mt-4 divide-y divide-navy-800 border-t border-navy-800">
            {educationData.map((edu) => (
              <Reveal key={`${edu.institution}-${edu.degree}`}>
                <TimelineEntry
                  title={edu.degree}
                  organization={edu.institution}
                  logo={edu.logo}
                  dates={edu.graduationLabel}
                  location={edu.location}
                  bullets={edu.bullets}
                />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resume;
