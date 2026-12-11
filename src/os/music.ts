/**
 * Swapnil FM: my actual favourite songs, played through Spotify's official embed (the only legal way to put real
 * songs on the site). Visitors signed in to Spotify hear full tracks; everyone else gets Spotify's 30-second previews.
 * The embed loads on the first play, never before, so the site stays fast and third-party-free until someone asks
 * for music.
 */

export type Station = { name: string; artist: string; id: string };

// Track ids checked against Spotify's oEmbed on 2026-12-10.
export const STATIONS: Station[] = [
  { name: "Teenage Vertigo", artist: "Sticky Fingers", id: "08lGalwWh1k8ikeFeaEn94" },
  { name: "I Wonder", artist: "Kanye West", id: "7rbECVPkY5UODxoOUVKZnA" },
  { name: "Not Like Us", artist: "Kendrick Lamar", id: "6AI3ezQ4o3HUoP6Dhudph3" },
  { name: "I'm Still Standing", artist: "Elton John", id: "1jDJFeK9x3OZboIAHsY9k2" },
  { name: "Beat It", artist: "Michael Jackson", id: "3BovdzfaX4jb5KFQwoPfAw" },
  { name: "I Was Made For Lovin' You", artist: "KISS", id: "07q0QVgO56EorrSGHC48y3" },
  { name: "Boys Don't Cry", artist: "The Cure", id: "4dneV7C1yDt9UtyxrQY375" },
];

type State = { station: number; playing: boolean; open: boolean };
let state: State = { station: 0, playing: false, open: false };
const listeners = new Set<() => void>();
const set = (p: Partial<State>) => {
  state = { ...state, ...p };
  listeners.forEach((l) => l());
};
export const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l));
export const getState = () => state;

const SPOTIFY = "https://open.spotify.com";
let host: HTMLElement | null = null;
let frame: HTMLIFrameElement | null = null;
let ready = false;
let queued: string | null = null; // a command waiting for the embed to finish loading
let loaded = -1; // which track the embed holds

// Spotify's iFrame API script is only a thin postMessage wrapper around this embed, and it needs eval, which the
// site's CSP forbids. So the page talks to the embed directly with the same messages and loads no Spotify script.
const send = (command: string) => frame?.contentWindow?.postMessage({ command }, SPOTIFY);

function onMessage(e: MessageEvent) {
  if (e.origin !== SPOTIFY || e.source !== frame?.contentWindow) return;
  if (e.data?.type === "ready") {
    ready = true;
    send("load_complete_ack");
    if (queued) send(queued), (queued = null);
  } else if (e.data?.type === "playback_update") set({ playing: e.data.payload?.isPaused === false });
}

/** The player card in the Shell hands over the element the embed should live in. */
export function mount(el: HTMLElement | null) {
  host = el;
}

function load(i: number) {
  if (!host) return;
  if (!frame) {
    frame = document.createElement("iframe");
    frame.title = "Spotify player";
    frame.allow = "autoplay; encrypted-media";
    host.appendChild(frame);
    window.addEventListener("message", onMessage);
  }
  ready = false;
  loaded = i;
  frame.src = `${SPOTIFY}/embed/track/${STATIONS[i].id}?utm_source=iframe-api`;
}

export function play(i = state.station) {
  set({ station: i, open: true });
  // Browsers may block playback without a tap inside the embed; its own play button is right there.
  if (loaded !== i) load(i), (queued = "play");
  else if (ready) send("play");
  else queued = "play";
}
export const pause = () => (ready ? send("pause") : (queued = null));
export const toggle = () => (state.playing ? pause() : play());
export const next = () => play((state.station + 1) % STATIONS.length);
export const prev = () => play((state.station + STATIONS.length - 1) % STATIONS.length);
export const tune = (i: number) => play(i);
/** Hide the player card (pausing first, so nothing plays out of sight). */
export const close = () => (pause(), set({ open: false }));
/** Index of the song whose name or artist starts with the words given, or -1. */
export const find = (q: string) => {
  const s = q.toLowerCase().trim();
  return s ? STATIONS.findIndex((t) => t.name.toLowerCase().includes(s) || t.artist.toLowerCase().includes(s)) : -1;
};
