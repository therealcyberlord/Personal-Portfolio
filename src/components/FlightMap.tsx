import { rings, type Pilot } from "@/data/flyoverBench";

type FlightMapProps = {
  pilot: Pilot;
  /** The full-width map: drawn in when it scrolls into view */
  large?: boolean;
};

const FlightMap = ({ pilot, large }: FlightMapProps) => (
  <svg
    viewBox="0 0 1240 1080"
    role="img"
    aria-label={`Flight map: ${pilot.name} caught ${pilot.caught.length} of ${rings.length} rings`}
    className="block w-full rounded-2xl border border-navy-700/60"
  >
    <image href="/images/blog/boston-map.webp" width="1240" height="1080" />
    <path
      d={pilot.path}
      pathLength={1}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={`stroke-gold-400 [stroke-width:10] md:[stroke-width:7] ${large ? "chat-draw" : ""}`}
    />
    {rings.map((ring) => (
      <circle
        key={ring.name}
        cx={ring.x}
        cy={ring.y}
        r={15}
        strokeWidth={5}
        className={`stroke-navy-200 ${pilot.caught.includes(ring.name) ? "fill-gold-400" : "fill-navy-950"}`}
      >
        <title>{ring.name}</title>
      </circle>
    ))}
    <circle cx={627} cy={819} r={10} className="fill-navy-200" />
    <text
      x={627}
      y={819}
      dy="1.35em"
      textAnchor="middle"
      strokeWidth={8}
      className={`fill-navy-200 stroke-navy-950 text-[44px] [paint-order:stroke] ${large ? "md:text-[26px]" : ""}`}
    >
      Start
    </text>
  </svg>
);

export default FlightMap;
