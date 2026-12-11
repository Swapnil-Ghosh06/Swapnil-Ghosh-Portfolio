"use client";

import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";
import { useMusic } from "./apps";
import { useOS } from "./context";
import { Icon } from "./icons";
import * as music from "./music";

/** The last year on GitHub as a little 3D city you can orbit. The full version with stats lives on the About page. */
export function GitHubWidget({ contributions }: { contributions: ContributionDay[] }) {
  const { go } = useOS();
  if (!contributions.length) return null;
  return (
    <div className="widget gh">
      <ContributionSkyline data={contributions} palette={["#5e4a1a", "#b98a1c", "#ffd54a", "#ff5b36"]} defaultView="3d" showStats={false} showLegend={false} showToggle={false} />
      <button className="gh__more" onClick={() => go("/about")}>
        Streaks and the busiest day are on my About page
      </button>
    </div>
  );
}

/** A little record player for my real favourites. The disc spins while Spotify is playing. */
export function NowPlaying() {
  const m = useMusic();
  const st = music.STATIONS[m.station];
  return (
    <div className={`widget np ${m.playing ? "np--on" : ""}`}>
      <button className="np__disc" onClick={() => music.toggle()} aria-label={m.playing ? `Pause ${st.name}` : `Play ${st.name}`}>
        <span className="np__label" />
        <span className="np__icon">
          <Icon name={m.playing ? "pause" : "play"} size={18} />
        </span>
      </button>
      <div className="np__info">
        <small>Swapnil FM · on my repeat</small>
        <strong>{st.name}</strong>
        <span>{st.artist}</span>
      </div>
      <span className="eq" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <button className="round np__next" onClick={() => music.prev()} aria-label="Previous song">
        <Icon name="back" size={16} />
      </button>
      <button className="round np__next" onClick={() => music.next()} aria-label="Next song">
        <Icon name="next" size={16} />
      </button>
    </div>
  );
}
