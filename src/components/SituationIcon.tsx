import type { ReactNode } from "react";
import type { SituationIconKey } from "../data/situations";

const paper = "var(--surface-raised)";
const accent = "var(--accent)";

/** Небольшие векторные иллюстрации, собранные в едином стиле. */
const illustrations: Record<SituationIconKey, ReactNode> = {
  airport: (
    <>
      <path d="M6 53h52M10 58h7m7 0h7m7 0h7m7 0h5" />
      <path d="M8 49V38h17v11M12 38v-7h8v7" fill={paper} />
      <path d="M10 31h12l-2-6h-8z" fill={accent} fillOpacity=".3" />
      <path d="M12 43h2m5 0h2M16 25v-5" />
      <g transform="rotate(-18 34 26)">
        <path d="M8 26h16l-5-11h6l12 11h14c4 0 8 2 8 5H21L8 26Z" fill={paper} />
        <path d="m26 31-7 10h6l14-10" fill={accent} fillOpacity=".35" />
        <path d="m9 26-3-8h5l8 8M45 26l3 5M29 28h1m5 0h1m5 0h1" />
      </g>
    </>
  ),
  plane: (
    <>
      <path
        d="M9 18a4 4 0 0 1 7-3 3 3 0 1 1 1 6H7a3 3 0 0 1 2-3ZM45 11a4 4 0 0 1 7-2 3 3 0 0 1 3 3"
        opacity=".45"
      />
      <path
        d="M29 10q3-6 6 0l3 17 18 10v6L38 37l-2 12 7 6v4l-11-4-11 4v-4l7-6-2-12-18 6v-6l18-10Z"
        fill={paper}
      />
      <path d="m26 27 6 3 6-3M28 20h8M30 15h4M32 31v19" />
      <path d="m8 37 18-6v6L8 43Zm30-6 18 6v6l-18-6Z" fill={accent} fillOpacity=".3" />
      <path d="M18 38v3m28-3v3M29 54h6" />
    </>
  ),
  hotel: (
    <>
      <path d="M7 57h50" />
      <rect x="16" y="10" width="32" height="47" rx="3" fill={paper} />
      <path d="M22 10V6h20v4M28 16v7m8-7v7m-8-3h8" />
      {[22, 36].map((x) =>
        [28, 38].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="6"
            height="6"
            rx="1"
            fill={accent}
            fillOpacity=".3"
          />
        )),
      )}
      <path d="M27 57v-7a5 5 0 0 1 10 0v7M32 48v9M24 47h16" />
      <path
        d="M7 57v-8m0 0c-6-1-5-8-2-9 4 0 6 5 2 9m0 0c6-1 7-6 4-8M55 57v-8m0 0c-5-1-6-6-3-8 4 0 6 5 3 8"
        fill={accent}
        fillOpacity=".2"
      />
    </>
  ),
  cafe: (
    <>
      <ellipse cx="33" cy="52" rx="24" ry="5" fill={accent} fillOpacity=".2" />
      <path d="M45 29h5a7 7 0 0 1 0 14h-5m1-10h4a3 3 0 0 1 0 6h-4" fill={paper} />
      <path d="M17 27h29v13a11 11 0 0 1-11 11h-7a11 11 0 0 1-11-11Z" fill={paper} />
      <path
        d="M18 33h27v7a10 10 0 0 1-10 10h-7a10 10 0 0 1-10-10Z"
        fill={accent}
        fillOpacity=".2"
        stroke="none"
      />
      <ellipse cx="31.5" cy="27" rx="14.5" ry="3" fill={paper} />
      <path d="M23 14c-4-5 5-5 1-10m8 16c-5-5 6-7 1-13m8 12c-3-4 4-5 1-9M23 39v3a5 5 0 0 0 5 5" />
      <ellipse cx="8" cy="28" rx="3" ry="6" fill={paper} />
      <path d="M8 34v14M49 56h5" />
    </>
  ),
  city: (
    <>
      <path d="M5 56h54M8 56V29h14v27m-9-27v-7h5v7" fill={paper} />
      <path d="M22 56V17h18v39M27 17v-6h8v6" fill={paper} />
      <path d="M40 56V35h16v21" fill={paper} />
      {[13, 28, 34, 46, 51].map((x, i) => (
        <path key={x} d={`M${x} ${i === 0 ? 35 : i < 3 ? 25 : 41}v3m0 5v3`} />
      ))}
      <path d="M28 56v-8h6v8" fill={accent} fillOpacity=".3" />
      <path d="M57 15c0 7-9 14-9 14s-9-7-9-14a9 9 0 1 1 18 0Z" fill={paper} />
      <circle cx="48" cy="15" r="3" fill={accent} fillOpacity=".45" />
    </>
  ),
  transport: (
    <>
      <path d="m20 48-8 12m32-12 8 12M17 55h30M14 60h36" />
      <rect x="14" y="7" width="36" height="44" rx="10" fill={paper} />
      <path d="M23 12h18M14 35h36" />
      <rect x="19" y="18" width="26" height="14" rx="3" fill={accent} fillOpacity=".25" />
      <path d="M32 18v14m-9-10h5m8 6h5" />
      <circle cx="22" cy="42" r="3" fill={accent} fillOpacity=".4" />
      <circle cx="42" cy="42" r="3" fill={accent} fillOpacity=".4" />
      <path d="M29 43h6m-10 5h14M24 7V4h16v3" />
    </>
  ),
  shop: (
    <>
      <path d="M8 57h48M12 57V27h40v30" fill={paper} />
      <path
        d="m11 15-4 12a5 5 0 0 0 10 0 5 5 0 0 0 10 0 5 5 0 0 0 10 0 5 5 0 0 0 10 0 5 5 0 0 0 10 0l-4-12Z"
        fill={paper}
      />
      <path
        d="m19 15-2 12m11-12-1 12m9-12 1 12m8-12 2 12M11 10h42v5H11Z"
        fill={accent}
        fillOpacity=".3"
      />
      <rect x="17" y="37" width="14" height="13" rx="1" fill={accent} fillOpacity=".2" />
      <path d="m20 47 8-7M37 57V37h10v20m-3-9v2" />
      <path d="M24 37v-3m-6 0h12M8 60h48" />
    </>
  ),
  emergency: (
    <>
      <path d="M23 18v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5m-13 0v-4h8v4" fill={paper} />
      <rect x="7" y="18" width="50" height="37" rx="6" fill={paper} />
      <path d="M8 26h48M15 18v37m34-37v37" strokeOpacity=".45" />
      <path d="M28 31h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill={accent} fillOpacity=".3" />
      <path d="M12 23h6m28 0h6M12 50h6m28 0h6M23 59h18" />
    </>
  ),
};

export default function SituationIcon({
  name,
  size = 44,
  onSelected = false,
}: {
  name: SituationIconKey;
  size?: number;
  onSelected?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-16 shrink-0 items-center justify-center rounded-2xl text-info ${onSelected ? "bg-surface" : "bg-surface-selected"}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <circle cx="32" cy="32" r="28" fill={accent} fillOpacity=".08" stroke="none" />
        {illustrations[name]}
      </svg>
    </span>
  );
}
