import { useId, useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/components/theme-provider";
import "./animated-theme-toggler.css";

/**
 * Sun/moon theme toggle. The morph is pure CSS driven by the `.dark` class,
 * so it stays in step with the theme however it was changed.
 */

export interface AnimatedThemeTogglerProps {
  sound?: boolean;
}

/* ── Audio ── */

let _ctx: AudioContext | null = null;
let _buf: AudioBuffer | null = null;

function audioCtx() {
  if (!_ctx) {
    _ctx = new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext)();
  }
  if (_ctx.state === "suspended") _ctx.resume();
  return _ctx;
}

function ensureBuf(ac: AudioContext): AudioBuffer {
  if (_buf && _buf.sampleRate === ac.sampleRate) return _buf;
  const rate = ac.sampleRate;
  const len = Math.floor(rate * 0.006);
  const buf = ac.createBuffer(1, len, rate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const sine = Math.sin(2 * Math.PI * 3400 * t);
    const noise = Math.random() * 2 - 1;
    ch[i] = (sine * 0.6 + noise * 0.4) * (1 - t) ** 3;
  }
  _buf = buf;
  return buf;
}

function tick(last: { current: number }) {
  const now = performance.now();
  if (now - last.current < 80) return;
  last.current = now;
  try {
    const ac = audioCtx();
    const buf = ensureBuf(ac);
    const src = ac.createBufferSource();
    const gain = ac.createGain();
    src.buffer = buf;
    gain.gain.value = 0.08;
    src.connect(gain);
    gain.connect(ac.destination);
    src.start();
  } catch {
    /* silent */
  }
}

/* ── Component ── */

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function AnimatedThemeToggler({
  sound = false,
}: AnimatedThemeTogglerProps) {
  const maskId = useId();
  const lastSound = useRef(0);
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";

  const toggle = () => {
    const change = () => flushSync(() => setTheme(next));
    // The new colours rise over the page like the ink in the headings (see "tide-over" in index.css)
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) change();
    else document.startViewTransition(change);
    if (sound) tick(lastSound);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Switch between light and dark"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <circle className="theme-toggle-bite" cx="17" cy="8" r="9" fill="black" />
        </mask>
        <g mask={`url(#${maskId})`}>
          <circle className="theme-toggle-body" cx="12" cy="12" r="9" fill="currentColor" />
        </g>
        <g className="theme-toggle-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {RAY_ANGLES.map((angle) => (
            <line key={angle} x1="12" y1="1" x2="12" y2="3" transform={`rotate(${angle} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}

export default AnimatedThemeToggler;
