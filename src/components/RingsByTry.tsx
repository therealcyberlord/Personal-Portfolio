import { pilots } from "@/data/flyoverBench";

const BASE = 136;

const RingsByTry = () => (
  <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
    {pilots.map((pilot) => (
      <div key={pilot.name}>
        <p className="text-center text-base font-medium text-navy-200">{pilot.name}</p>
        <svg
          height={BASE + 16}
          role="img"
          aria-label={`${pilot.name}. ${pilot.tries.map(({ rings }, i) => `Try ${i + 1}: ${rings} of 10 rings`).join(". ")}`}
          className="mt-2 block w-full"
        >
          {pilot.tries.map(({ rings }, i) => {
            const x = `${((i + 0.5) / pilot.tries.length) * 100}%`;
            const height = rings * 12;
            const r = Math.min(4, height);
            return (
              <g key={i}>
                <title>{`Try ${i + 1}: ${rings} of 10 rings`}</title>
                {/* a nested svg because path data can't take a percent x */}
                <svg x={x} y={BASE} overflow="visible">
                  <path
                    d={`M-10 0v${r - height}q0 ${-r} ${r} ${-r}h${20 - 2 * r}q${r} 0 ${r} ${r}V0Z`}
                    className={rings === 10 ? "fill-gold-400" : "fill-navy-500"}
                  />
                </svg>
                <text x={x} y={BASE - height - 4} textAnchor="middle" className="fill-navy-200 text-[12px]">{rings}</text>
                <text x={x} y={BASE + 13} textAnchor="middle" className="fill-navy-500 text-[11px]">{i + 1}</text>
              </g>
            );
          })}
          <line x2="100%" y1={BASE} y2={BASE} className="stroke-navy-600" />
        </svg>
      </div>
    ))}
  </div>
);

export default RingsByTry;
