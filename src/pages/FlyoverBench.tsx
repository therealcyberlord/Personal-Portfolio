import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import FlightMap from "@/components/FlightMap";
import usePageTitle from "@/hooks/usePageTitle";
import { posts } from "@/data/posts";
import { pilots } from "@/data/flyoverBench";

const [post] = posts;
const [winner, ...others] = pilots;
const captions = [
  "Opus 5.5: ten rings in 1:16.5",
  "Sonnet 5.6: ten rings in 1:18.8",
  "Sonnet 5.5: nine rings",
  "Haiku 5.5: three rings",
];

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
            I have a small flying game that runs in the browser. You steer a seaplane over a 3D model of Boston, made from the
            city&apos;s own building data and aerial photos. Ten gold rings float in the air, one at each iconic landmark, like
            Faneuil Hall, the Public Garden and the Prudential Tower.
          </p>
          <p>
            The goal is to fly through all ten rings as fast as you can. You can take them in any order, so the route matters as
            well as the steering.
          </p>
          <p>
            I wondered what would happen if AI models played it, so I gave the controls to five Claude models, all running in
            Claude Code. None of them saw the source code. Each got the same short brief: what the keys do, how the rings work, and
            that the best of three tries counts.
          </p>
        </section>

        <figure className="max-w-5xl!">
          <img
            src="/images/blog/flyover-garden.webp"
            width={1600}
            height={900}
            alt="A seaplane flying low over the lagoon in Boston's Public Garden, toward a golden ring, with the downtown towers behind"
            className={photo}
          />
          <figcaption className={caption}>Figure 1. Opus 5.6 reaches the Public Garden, 19 seconds into the winning flight.</figcaption>
        </figure>

        <section className="space-y-5">
          <h2 className={heading}>The rules</h2>
          <ul className={list}>
            <li>The game stands still while a model thinks, so only flying time counts.</li>
            <li>
              A <strong className={subheading}>move</strong> is one message from the model to the game. It says which keys to
              hold and for how long, up to ten seconds in all. For example,{" "}
              <code className={key}>W+A 1.5, D 2</code> is one move with two steps: climb and turn left for 1.5 seconds,
              then turn right for 2. There is also a fast key, <code className={key}>FAST</code>, which makes the
              plane about 2.6 times as fast as normal.
            </li>
            <li>
              The game flies the move, stops again, and reports the height, the speed and where one ring is: the ring its arrow
              points at. The model is free to ignore the arrow. It can also ask for a screenshot, which shows the other rings too
              and does not use up a move.
            </li>
            <li>
              If the plane hits a building, the game puts it back where it was about three seconds earlier. The clock keeps
              running.
            </li>
            <li>
              Each try allows 60 moves. That makes short moves costly: 60 moves of one second add up to just one minute in
              the air.
            </li>
            <li>A try ends when all ten rings are caught, when the moves run out, or when the model gives up.</li>
            <li>Most rings wins. Equal rings go to the faster time.</li>
          </ul>
        </section>

        <figure>
          <img
            src="/images/blog/flyover-model-view.webp"
            width={1600}
            height={1120}
            loading="lazy"
            alt="The seaplane banking over Boston's waterfront, with a golden ring marked Faneuil Hall, 130 m, just ahead"
            className={photo}
          />
          <dl className="card mt-4 space-y-4 text-base">
            <div>
              <dt className="text-navy-400">The game says</dt>
              <dd className={quote}>
                28.7s | 7/10 rings | 106 m high | 535 km/h | target Faneuil Hall, 130 m away, on screen at x 32, y -14
              </dd>
            </div>
            <div>
              <dt className="text-navy-400">Opus 5.6 answers with one move</dt>
              <dd className={quote}>D+S+FAST 0.1, D+FAST 0.1, FAST 0.4, W+FAST 0.75</dd>
            </div>
          </dl>
          <figcaption className={caption}>Figure 2. One move in the winning flight. It caught Faneuil Hall and lined up the next ring.</figcaption>
        </figure>

        <section className="space-y-5">
          <h2 className={heading}>Setup: every pilot ran in Claude Code</h2>
          <p>
            A model on its own only writes text. To fly, it needs a harness: the program around it that gives it tools, runs
            them and hands back what happened. Here the harness was Claude Code, in its desktop app.
          </p>
          <p>
            The app has a built-in browser, so the game was open right there. Each pilot was a fresh Claude Code agent, and the
            brief allowed it two tools: one to send a move to the game, and one to take a screenshot. The pilots flew one at a time.
          </p>
          <p>
            The three tries were not stateless. Each model flew all of them in one conversation, so on tries two and three it
            still had its earlier moves and the game&apos;s reports in memory, and could learn from them. Only the first try
            started from zero.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Results</h2>
          <p>
            I scored each model by its best try. I also went through the saved log of all 717 moves to measure how each one flew.
          </p>
          <p>
            Opus 5.6 came first, with all ten rings in 37.2 seconds. Opus 5.5 and Sonnet 5.6 also caught all ten, in about twice
            the time. Sonnet 5.5 reached nine rings, and Haiku 5.5 reached three.
          </p>
          <table className={table}>
            <caption className={tableCaption}>Table 1. Rings caught in each try, with the time if it caught all ten. Best try in gold.</caption>
            <thead className="text-navy-500">
              <tr className="border-b border-navy-700">
                {["Model", "Try 1", "Try 2", "Try 3"].map((column) => (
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
                      {attempt.rings} {attempt.rings === 1 ? "ring" : "rings"}
                      {i === pilot.best && <span className="sr-only"> best</span>}
                      {attempt.time && <span className="block font-mono text-xs">{attempt.time}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Seven of the 15 tries caught all ten rings. The three models that finished did it at least twice, and each time they
            were faster than before.
          </p>
          <table className={table}>
            <caption className={tableCaption}>
              Table 2. How each model flew, over all three tries. Fast is the share of flying time with the fast key held.
            </caption>
            <thead className="text-navy-500">
              <tr className="border-b border-navy-700 align-bottom text-xs sm:text-base">
                {["Model", "Rings of 30", "Moves", "Seconds per move", "Fast", "Screen\u00adshots"].map((column) => (
                  <th key={column} scope="col" className="py-2 pr-2 font-normal">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pilots.map(({ name, flew }) => (
                <tr key={name} className="border-b border-navy-800">
                  <th scope="row" className="py-3 pr-2 font-medium text-navy-200">{name}</th>
                  {[flew.rings, flew.moves, flew.perMove, `${flew.fast}%`, flew.screenshots].map((value, i) => (
                    <td key={i} className="py-3 pr-2">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>What the logs show</h2>
          <p>Five patterns stand out. I did not test which of them decided the race.</p>
          <h3 className={subheading}>Route</h3>
          <p>
            The game points an arrow at one ring at a time, and the other models mostly followed it. On try one, Opus 5.6 went
            downtown first and finished in a minute. Then it switched. For the next two tries it caught the three Back Bay rings
            first, at the bottom left of the map, which left one clean sweep through the other seven. Its time fell to 38.5
            seconds, then 37.2.
          </p>
        </section>

        <figure className="max-w-5xl!">
          <Reveal>
            <FlightMap pilot={winner} large />
          </Reveal>
          <figcaption className={caption}>Figure 3. The winning flight, Opus 5.6: ten rings in 37.2 seconds.</figcaption>
        </figure>

        <section>
          <p>
            Opus 5.5 and Sonnet 5.6 kept to one order on all three tries: the State House first, then down to the Back Bay. From
            there they had to fly back across the city with nothing to catch. On their best tries that took 22.9 and 21.1
            seconds. That is more than half of their gap to the winner.
          </p>
        </section>

        <div className="max-w-5xl!">
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((pilot, i) => (
              <figure key={pilot.name}>
                <FlightMap pilot={pilot} />
                <figcaption className={caption}>{captions[i]}</figcaption>
              </figure>
            ))}
          </div>
          <p className={caption}>
            Figure 4. The best try of the other four models. Gold dots are rings the model caught, empty dots are rings it
            missed. A loose end partway along the line is a crash.
          </p>
        </div>

        <section className="space-y-5">
          <h3 className={subheading}>Speed</h3>
          <p>
            Opus 5.6 held the fast key for the whole of its best try. Haiku never used it. But speed alone was not enough: Sonnet
            5.5 held the key 76% of the time and never caught all ten rings.
          </p>
          <h3 className={subheading}>Length of each move</h3>
          <p>
            The three models that finished flew 1.6 to 2.0 seconds per move. The other two flew 1.2 and 0.9. Five of the 15
            tries ended because the model had used all 60 moves. Three more ended because the model gave up: Haiku twice, Sonnet
            5.5 once.
          </p>
          <p>
            On its best try, Haiku spent 60 moves on 45 seconds of flying, mostly small turns that went too far and had to be
            turned back. Opus 5.6 crossed the whole city in 19 moves.
          </p>
          <h3 className={subheading}>Looking</h3>
          <p>
            Screenshots were optional, because the game&apos;s text report is enough to steer by. Opus 5.6 looked before almost
            every move, 80 times in all. Sonnet 5.6 looked once, flew by the numbers, and still caught all ten rings twice.
          </p>
          <p>
            Sonnet 5.6 also reused its own flight. The same keys give almost the same flight every time, so on its second try it
            repeated the first 76 seconds of its first try, packed into 11 moves instead of 51. That left enough moves to catch
            all ten rings. Its third and best try was mostly new: it left the old path after 12 seconds.
          </p>
          <h3 className={subheading}>Thinking time</h3>
          <p>
            Only flying time counts, so did the winner just think longer? It did take its time: 15 minutes for its three tries.
            But Sonnet 5.5 took almost as long and never caught all ten rings, while Sonnet 5.6 did it twice and needed only
            about five.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Limitations</h2>
          <ul className={list}>
            <li>The sample is small: one pilot per model. Second and third place are only 2.3 seconds apart.</li>
            <li>
              The setups were not identical. Opus 5.5 and Sonnet 5.5 each had their own Claude Code session, and the other
              three ran as helpers inside one shared session.
            </li>
            <li>Opus 5.6 also helped build the game, but every pilot started with a clean context.</li>
          </ul>
        </section>

        <section className="space-y-5">
          <h2 className={heading}>Can you beat it?</h2>
          <img
            src="/images/blog/flyover-finish.webp"
            width={1600}
            height={900}
            loading="lazy"
            alt="The seaplane over the North End, with the message All ten in 0:37"
            className={photo}
          />
          <p>
            You get the same city and the same rings, but the game will not wait while you think. The time to beat is 37.2
            seconds.
          </p>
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
          Pictures and flight paths are made by replaying each model&apos;s saved moves. City model and aerial photos: City of
          Boston. Some map data © OpenStreetMap contributors.
        </footer>
      </article>
    </div>
  );
}

export default FlyoverBench;
