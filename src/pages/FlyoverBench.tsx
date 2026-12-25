import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import FlightFilm from "@/components/FlightFilm";
import FlightMap from "@/components/FlightMap";
import RingsByTry from "@/components/RingsByTry";
import TimesByTry from "@/components/TimesByTry";
import usePageTitle from "@/hooks/usePageTitle";
import { posts } from "@/data/posts";
import { clock, pilots, type Pilot } from "@/data/flyoverBench";

const [post] = posts;
const [winner, ...others] = pilots;
const result = ({ name, tries, best }: Pilot) => {
  const { rings, seconds } = tries[best];
  return `${name}: ${rings} rings${seconds ? ` in ${clock(seconds)}` : ""}`;
};

const heading = "display text-3xl text-navy-200";
const subheading = "font-medium text-navy-200";
const list = "list-disc space-y-2.5 pl-5 marker:text-gold-400/70";
const caption = "mt-3 text-center text-base text-navy-400";
const key = "rounded-md bg-navy-800 px-1.5 py-0.5 font-mono text-sm whitespace-nowrap text-navy-200";
const photo = "h-auto w-full rounded-2xl border border-navy-700/60";
const table = "w-full border-collapse text-left text-sm sm:text-base";
const tableCaption = "pb-3 text-left text-base text-navy-400";
const quote = "mt-1 font-mono text-sm leading-relaxed text-navy-200";

function FlyoverBench() {
  usePageTitle(post.title);

  return (
    <div className="px-6 pt-36 pb-24">
      <article className="mx-auto max-w-5xl space-y-12 text-lg leading-relaxed text-navy-300 *:mx-auto *:max-w-2xl">
        <header>
          <Link to="/blog" className="inline-flex items-center gap-2 text-base text-navy-400 transition-colors hover:text-gold-400">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All posts
          </Link>
          <p className="mt-10 font-mono text-xs text-navy-500">{post.date}</p>
          <h1 className="display mt-3 text-4xl text-navy-200 md:text-6xl">{post.title}</h1>
          <p className="mt-5 text-xl text-navy-400">{post.description}</p>
        </header>

        <section className="space-y-5">
          <p>
            Over the holiday break I made a small flying game that runs in the browser. Everyone seems to be building 3D games with
            Claude Opus 5.6, and game development is a part of coding I haven&apos;t explored much.
          </p>
          <p>
            The premise is simple: you steer a seaplane over a 3D model of Boston, made from the city&apos;s own building data and
            aerial photos. Ten gold rings float in the air, one at each iconic landmark, like Faneuil Hall, the Public Garden and the
            Prudential Tower. You can go up, down, left and right, and you can speed up. The goal is to fly through all ten rings as
            fast as you can, in any order.
          </p>
          <p>
            Models keep doing well on some of the most challenging benchmarks. I wanted to see what happens in an environment they
            have never seen before. Games tell a lot about decision making, so I turned mine into a simple benchmark: can Claude
            models, running in the Claude Code harness, learn as they go?
          </p>
        </section>

        <figure className="max-w-5xl!">
          <FlightFilm pilot={winner} />
          <figcaption className={caption}>
            Figure 1. The winning flight: Opus 5.6 catches all ten rings in 38 seconds. The pauses for thinking are cut out, and
            there is no sound.
          </figcaption>
        </figure>

        <section className="space-y-5">
          <h2 className={heading}>How the game works</h2>
          <ul className={list}>
            <li>The game stands still while a model thinks, so only flying time counts.</li>
            <li>
              A <strong className={subheading}>move</strong> says which keys to hold and for how long, up to ten seconds in all.{" "}
              <code className={key}>W+A 1.5, D 2</code> means climb and turn left for 1.5 seconds, then turn right for 2. Holding{" "}
              <code className={key}>FAST</code> makes the plane about 2.6 times as fast.
            </li>
            <li>
              After each move the game reports the height, the speed and where its arrow points. The arrow starts on the State House.
              After that, it usually points to the nearest ring left. The model can ignore it. It can also ask for a screenshot, which
              does not use up a move.
            </li>
            <li>Hitting a building puts the plane back about three seconds, and the clock keeps running.</li>
            <li>
              A try ends when all ten rings are caught, after 60 moves, or when the model gives up. Most rings wins, then the fastest
              time.
            </li>
          </ul>
        </section>

        <figure>
          <img
            src="/images/blog/flyover-model-view.webp"
            width={1600}
            height={1120}
            loading="lazy"
            alt="The seaplane high over Boston, facing a ring above a glass tower and a second ring behind it, while a gold arrow points right to the State House, 1.0 km"
            className={photo}
          />
          <dl className="card mt-4 space-y-4 text-base">
            <div>
              <dt className="text-navy-400">The game says</dt>
              <dd className={quote}>
                3.0s | 0/10 rings | 291 m high | 493 km/h | target State House, 1.0 km away, OFF SCREEN, arrow points 90 deg
              </dd>
            </div>
            <div>
              <dt className="text-navy-400">Opus 5.6 answers with one move</dt>
              <dd className={quote}>FAST 1.9, D+W+FAST 0.2, FAST 0.35</dd>
            </div>
          </dl>
          <figcaption className={caption}>
            Figure 2. One move in the winning flight. The arrow says turn back to the State House, where it always starts. Opus 5.6
            ignores it and flies straight at the two Back Bay towers, 200 Clarendon and the Prudential.
          </figcaption>
        </figure>

        <section className="space-y-5">
          <h2 className={heading}>Setup: every model ran in Claude Code</h2>
          <p>
            A model on its own only writes text. To fly, it needs a harness: the program around it that gives it tools, runs them and
            hands back what happened. Here that was Claude Code.
          </p>
          <p>
            A script ran the whole experiment, one model at a time. Each model got a fresh Claude Code with its built-in tools
            switched off, the same brief, the same effort setting (high) and the same four tools: start a try, send a move, take a
            screenshot and give up.
          </p>
          <p>
            The five tries were not stateless. Each model flew all of them in one conversation, so from the second try on it still
            had its earlier moves and the game&apos;s reports in memory. That is the main topic of this experiment: can a harness learn
            from its own tries, and does the model change the learning curve?
          </p>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Results</h2>
          <p>
            Opus 5.6 came first, with all ten rings in 38 seconds. Sonnet 5.6, Opus 5.5 and Sonnet 5.5 also caught all ten, and
            Haiku 5.5 ended one short. As a check I replayed all 25 tries from their saved moves, and every one came out exactly the
            same.
          </p>
          <table className={table}>
            <caption className={tableCaption}>Table 1. Rings caught in each try, with the time if it was all ten. Best try in gold.</caption>
            <thead className="text-navy-500">
              <tr className="border-b border-navy-700">
                {["Model", ...pilots[0].tries.map((_, i) => `Try ${i + 1}`)].map((column) => (
                  <th key={column} scope="col" className="py-2 pr-2 font-normal">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pilots.map((pilot) => (
                <tr key={pilot.name} className="border-b border-navy-800 align-top">
                  <th scope="row" className="py-3 pr-2 font-medium whitespace-nowrap text-navy-200">{pilot.name}</th>
                  {pilot.tries.map((attempt, i) => (
                    <td key={i} className={`py-3 pr-2 whitespace-nowrap ${i === pilot.best ? "text-gold-400" : ""}`}>
                      {attempt.rings}
                      {i === pilot.best && <span className="sr-only"> best</span>}
                      {attempt.seconds && <span className="block font-mono text-[10px] sm:text-xs">{clock(attempt.seconds)}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Did they learn?</h2>
          <p>
            Yes, within one conversation. Nothing changed between tries except the record of earlier moves, and with it all five
            models flew their best try last. Sonnet 5.5 and Haiku caught more rings every single time. The harness was the same for
            everyone, so the different curves probably come from the models.
          </p>
        </section>

        <figure className="max-w-5xl!">
          <RingsByTry />
          <figcaption className={caption}>Figure 3. Rings caught in each of the five tries. Gold bars are tries that caught all ten.</figcaption>
        </figure>

        <section className="space-y-5">
          <p>They learned in two ways.</p>
          <p>
            <strong className={subheading}>Replay and add.</strong> The game has no luck in it, so old moves can be flown again, and
            four of the models did that. Haiku did it most: each try began by repeating the one before, then went a little further. Its last try
            packed the first 117 seconds of the fourth into 17 moves instead of 49, and the moves it saved bought three more rings.
          </p>
          <p>
            <strong className={subheading}>Plan again.</strong> Opus 5.6 copied almost nothing. After its first try it changed the
            order of the rings, then flew that new route a little tighter each time.
          </p>
          <p>
            Even a failed try could pay off. Sonnet 5.6 used its third to test a faster start, crashed twice and gave up after five
            rings. But the start itself worked, and its last two tries both open with it.
          </p>
          <h3 className={subheading}>Does it bottom out?</h3>
          <p>
            For Opus 5.6, it looks that way. It gained 22 seconds on its second try, then 7.8, then 1.0, then 0.5. Not much was left:
            I checked every possible order of the ten rings, and the one it switched to is the shortest. Even straight lines between
            those rings at top speed would take about 33 seconds.
          </p>
          <p>The others still had room. Sonnet 5.5 and Haiku were still improving when they ran out of tries.</p>
        </section>

        <figure className="max-w-5xl!">
          <TimesByTry />
          <figcaption className={caption}>
            Figure 4. Time for each try that caught all ten rings, lower is faster. A gap is a try that missed at least one. Haiku
            never caught all ten, so it has no times.
          </figcaption>
        </figure>

        <section className="space-y-5">
          <h2 className={heading}>What set the winner apart</h2>
          <p>I went through the log of all 1,174 moves and found four differences. I did not test which of them decided the race.</p>
          <p>
            <strong className={subheading}>Route.</strong> Sonnet 5.6, Opus 5.5 and Haiku followed the arrow on every try: down to the
            Back Bay, at the bottom left of the map, and then all the way back with nothing to catch. Even a perfect flight in that
            order would take about 45 seconds. Opus 5.6 caught the two Back Bay towers first, which left one clean sweep through the
            other eight rings.
          </p>
        </section>

        <figure className="max-w-5xl!">
          <Reveal>
            <FlightMap pilot={winner} large />
          </Reveal>
          <figcaption className={caption}>Figure 5. The winner&apos;s route: the two Back Bay towers first, then one sweep up to Old North Church.</figcaption>
        </figure>

        <section className="space-y-5">
          <p>
            <strong className={subheading}>Speed.</strong> The more a model held the fast key, the better it placed. That is not a
            rule, though: in an earlier race Sonnet 5.5 held it 76% of the time and still came fourth.
          </p>
          <p>
            <strong className={subheading}>Looking.</strong> Opus 5.6 took a screenshot before almost every move. The others mostly
            flew by the game&apos;s text report, and Opus 5.5 flew its best try without looking once.
          </p>
          <p>
            <strong className={subheading}>Thinking time.</strong> The winner did not just think longer. Opus 5.6 spent less time than
            Haiku, and Sonnet 5.6 thought the longest and came second.
          </p>
          <table className={table}>
            <caption className={tableCaption}>
              Table 2. How each model flew, over all five tries. Fast is the share of flying time with the fast key held.
            </caption>
            <thead className="text-navy-500">
              <tr className="border-b border-navy-700">
                {["Model", "Fast", "Screenshots", "Thinking"].map((column) => (
                  <th key={column} scope="col" className="py-2 pr-2 font-normal">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pilots.map(({ name, flew }) => (
                <tr key={name} className="border-b border-navy-800">
                  <th scope="row" className="py-3 pr-2 font-medium text-navy-200">{name}</th>
                  <td className="py-3 pr-2">{flew.fast}%</td>
                  <td className="py-3 pr-2">{flew.screenshots}</td>
                  <td className="py-3 pr-2">{flew.thinking} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="max-w-5xl!">
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((pilot) => (
              <figure key={pilot.name}>
                <FlightMap pilot={pilot} />
                <div className="mt-4">
                  <FlightFilm pilot={pilot} />
                </div>
                <figcaption className={caption}>{result(pilot)}</figcaption>
              </figure>
            ))}
          </div>
          <p className={caption}>
            Figure 6. The best try of the other four models, as a map and a film. Gold dots are rings the model caught, empty dots
            are rings it missed.
          </p>
        </div>

        <section className="space-y-5">
          <h2 className={heading}>Limitations</h2>
          <p>
            One run per model is a small sample, so each curve shows a pattern, not proof. In two earlier races of three tries, Opus
            5.6 also won, at 37.2 and 39.5 seconds, but Sonnet 5.6 and Opus 5.5 traded second place.
          </p>
          <p>Opus 5.6 also helped me build the game, but no model could see its code during the race.</p>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Can you beat it?</h2>
          <img
            src="/images/blog/flyover-finish.webp"
            width={1600}
            height={900}
            loading="lazy"
            alt="The seaplane over the North End, with the message All ten in 0:38"
            className={photo}
          />
          <p>The time to beat is 38 seconds.</p>
          <a
            href="https://flyover.xingyubian.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-navy-200 py-2 pr-2 pl-5 text-base font-medium text-navy-950 transition-transform duration-300 ease-spring hover:bg-white active:scale-[0.97]"
          >
            Fly the game
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-950/10 transition-transform duration-300 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-px">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </section>

        <footer className="border-t border-navy-800 pt-6 font-mono text-xs leading-relaxed text-navy-500">
          Pictures, films and flight paths are made by replaying each model&apos;s saved moves. City model and aerial photos: City of
          Boston. Some map data © OpenStreetMap contributors.
        </footer>
      </article>
    </div>
  );
}

export default FlyoverBench;
