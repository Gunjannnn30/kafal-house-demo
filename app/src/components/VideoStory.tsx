import { useEffect, useState } from "react";
import { story, clips } from "../data/media";

function useReduced() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduce(m.matches);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, []);
  return reduce;
}

export default function VideoStory() {
  const reduce = useReduced();

  return (
    <section className="story" id="story">
      <div className="story__head">
        <p className="eyebrow">The café</p>
        <h2>A room on Rajpur Road, filmed on an ordinary Tuesday</h2>
        <p className="story__lead">
          Two rooms and a terrace under the deodar. The roaster sits by the window, so the whole place smells of it on
          the days we roast. Everything below was shot here, in the quiet hours between the morning rush and lunch.
        </p>
      </div>

      <div className="story__grid">
        <figure className="story__main">
          {reduce ? (
            <img src={story.poster} alt="Coffee beans turning in the roaster at Kafal House" />
          ) : (
            <video
              src={story.src}
              poster={story.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Coffee beans turning in the roaster at Kafal House"
            />
          )}
          <figcaption>
            <b>The roast</b>
            Tuesday mornings, 8am. Twelve kilos at a time, and the whole street knows.
          </figcaption>
        </figure>

        <div className="story__side">
          {clips.map((c) => (
            <figure key={c.caption}>
              {reduce ? (
                <img src={c.poster} alt={c.caption} />
              ) : (
                <video src={c.src} poster={c.poster} autoPlay muted loop playsInline preload="none" aria-label={c.caption} />
              )}
              <figcaption>{c.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="story__facts">
        <div>
          <b>2019</b>
          <span>Opened with four tables and one grinder</span>
        </div>
        <div>
          <b>12</b>
          <span>Tables, none of them timed</span>
        </div>
        <div>
          <b>6am</b>
          <span>The bake starts, every day of the week</span>
        </div>
        <div>
          <b>3</b>
          <span>Farms we buy green coffee from, named on the board</span>
        </div>
      </div>
    </section>
  );
}
