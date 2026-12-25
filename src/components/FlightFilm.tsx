import type { Pilot } from "@/data/flyoverBench";

/** A pilot's best try, filmed by replaying its saved moves. No sound. */
const FlightFilm = ({ pilot }: { pilot: Pilot }) => {
  const file = `/videos/blog/flyover-${pilot.name.toLowerCase().replace(" ", "-")}`;
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={`${file}.webp`}
      aria-label={`${pilot.name} flying its best try, no sound`}
      className="block aspect-video w-full rounded-2xl border border-navy-700/60"
    >
      <source src={`${file}.mp4`} type="video/mp4" />
    </video>
  );
};

export default FlightFilm;
