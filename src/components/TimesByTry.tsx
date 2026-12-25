import { clock, pilots } from "@/data/flyoverBench";

const HEIGHT = 234;

// One time scale for every panel, in seconds
const ticks = [30, 60, 90, 120];
const timeY = (seconds: number) => 210 - (seconds - 30) * 2;

const TimesByTry = () => (
  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
    {pilots.filter((pilot) => pilot.tries.some((t) => t.seconds)).map((pilot) => {
      const dots = pilot.tries.map(({ seconds }, i) => ({
        x: `${((i + 0.5) / pilot.tries.length) * 100}%`,
        y: seconds ? timeY(seconds) : 0,
        seconds,
        result: seconds ? `all ten rings in ${clock(seconds)}` : "did not get all ten rings",
      }));
      const first = dots.findIndex((dot) => dot.seconds);
      return (
        <div key={pilot.name}>
          <p className="text-center text-base font-medium text-navy-200">{pilot.name}</p>
          {/* No viewBox: x is in percent, so text and dots keep their size. The left margin holds the tick labels. */}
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
            {dots.slice(1).map((dot, i) =>
              dot.seconds && dots[i].seconds ? (
                <line key={i} x1={dots[i].x} y1={dots[i].y} x2={dot.x} y2={dot.y} strokeLinecap="round" className="stroke-gold-400 stroke-2" />
              ) : null,
            )}
            {dots.map(({ x, y, seconds, result }, i) => (
              <g key={i}>
                <text x={x} y={HEIGHT - 4} textAnchor="middle" className="fill-navy-500 text-[11px]">{i + 1}</text>
                {seconds && (
                  <>
                    <title>{`Try ${i + 1}: ${result}`}</title>
                    <circle cx={x} cy={y} r={12} fill="transparent" />
                    <circle cx={x} cy={y} r={7} className="fill-navy-950" />
                    <circle cx={x} cy={y} r={4} className="fill-gold-400" />
                    {(i === first || i === pilot.best) && (
                      // the end tries anchor inward so the label stays in the panel
                      <text
                        x={x}
                        y={i === first ? y - 9 : y + 19}
                        dx={i === 0 ? -8 : i === dots.length - 1 ? 8 : 0}
                        textAnchor={i === 0 ? "start" : i === dots.length - 1 ? "end" : "middle"}
                        className="fill-navy-400 stroke-navy-950 text-[12px] [paint-order:stroke] [stroke-width:4]"
                      >
                        {clock(seconds)}
                      </text>
                    )}
                  </>
                )}
              </g>
            ))}
          </svg>
        </div>
      );
    })}
  </div>
);

export default TimesByTry;
