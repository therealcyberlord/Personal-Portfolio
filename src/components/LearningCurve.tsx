import { clock, pilots } from "@/data/flyoverBench";

const HEIGHT = 374;
const DIVIDER = 141;
const SLOWEST = 170;
const FASTEST = 330;

// One time scale for every panel, in seconds
const ticks = [30, 60, 90, 120, 150];

const timeY = (seconds: number) => FASTEST - ((seconds - 30) / 120) * (FASTEST - SLOWEST);
const label = "fill-navy-400 stroke-navy-950 text-[12px] [paint-order:stroke] [stroke-width:4]";

const LearningCurve = () => (
  <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
    {pilots.map((pilot, panel) => {
      const dots = pilot.tries.map(({ rings, seconds }, i) => ({
        x: `${((i + 0.5) / pilot.tries.length) * 100}%`,
        y: seconds ? timeY(seconds) : 36 + (rings / 9) * 96,
        rings,
        seconds,
        result: seconds ? `all ten rings in ${clock(seconds)}` : `${rings} ${rings === 1 ? "ring" : "rings"}`,
      }));
      return (
        <div key={pilot.name}>
          <p className="text-center text-base font-medium text-navy-200">{pilot.name}</p>
          {/* No viewBox: x is in percent, so text and dots keep their size. The left margin holds the time labels. */}
          <svg
            height={HEIGHT}
            role="img"
            aria-label={`${pilot.name}. ${dots.map((dot, i) => `Try ${i + 1}: ${dot.result}`).join(". ")}`}
            className="mt-2 ml-8 block w-[calc(100%-2rem)] overflow-visible"
          >
            {ticks.map((tick) => (
              <g key={tick}>
                <line x2="100%" y1={timeY(tick)} y2={timeY(tick)} className="stroke-navy-800" />
                <text x={-32} y={timeY(tick)} dy="0.35em" className="fill-navy-500 text-[11px] tabular-nums">
                  {clock(tick).slice(0, -2)}
                </text>
              </g>
            ))}
            <line x1={-32} x2="100%" y1={DIVIDER} y2={DIVIDER} className="stroke-navy-600" />
            {dots.slice(1).map((dot, i) => (
              <line key={i} x1={dots[i].x} y1={dots[i].y} x2={dot.x} y2={dot.y} strokeLinecap="round" className="stroke-gold-400 stroke-2" />
            ))}
            {/* after the segments, so the text halo cuts them */}
            {panel === 0 && (
              <>
                <text x={-32} y={HEIGHT - 6} className="fill-navy-500 text-[11px]">try</text>
                <text x={-32} y={11} className={label}>not all ten</text>
                <text x={-32} y={DIVIDER + 14} className={label}>all ten rings</text>
              </>
            )}
            {dots.map(({ x, y, rings, seconds, result }, i) => (
              <g key={i}>
                <title>{`Try ${i + 1}: ${result}`}</title>
                <circle cx={x} cy={y} r={12} fill="transparent" />
                <circle cx={x} cy={y} r={7} className="fill-navy-950" />
                <circle cx={x} cy={y} r={4} className={`stroke-gold-400 stroke-2 ${seconds ? "fill-gold-400" : "fill-navy-950"}`} />
                <text x={x} y={HEIGHT - 6} textAnchor="middle" className="fill-navy-500 text-[11px]">{i + 1}</text>
                {!seconds && <text x={x} y={y - 9} textAnchor="middle" className={label}>{rings}</text>}
                {seconds && i === pilot.best && <text x={x} y={y + 19} textAnchor="middle" className={label}>{clock(seconds)}</text>}
              </g>
            ))}
          </svg>
        </div>
      );
    })}
  </div>
);

export default LearningCurve;
