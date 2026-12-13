import React from "react";

/**
 * Tactile torn-paper divider inspired by editorial collage / zine transitions.
 * Renders a crisp jagged deckle edge with subtle curl shadow between contrasting surfaces.
 */
export default function TornPaperEdge({
  fill = "#121110",
  bg = "transparent",
  flip = false,
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className={`block w-full h-7 sm:h-10 md:h-12 ${flip ? "rotate-180" : ""}`}
      >
        {/* Soft torn paper edge shadow */}
        <path
          d="M0,24 L38,18 L76,27 L118,14 L156,22 L198,10 L242,25 L286,16 L328,28 L374,12 L422,22 L468,15 L516,29 L562,13 L612,24 L658,11 L706,23 L752,17 L798,28 L848,14 L896,24 L944,12 L992,26 L1040,15 L1088,23 L1136,11 L1184,26 L1232,16 L1280,24 L1328,13 L1376,25 L1412,18 L1440,22 L1440,54 L0,54 Z"
          fill="rgba(23,21,19,0.08)"
          transform="translate(0, -3)"
        />
        {/* Crisp white paper fiber highlight */}
        <path
          d="M0,26 L38,20 L76,29 L118,16 L156,24 L198,12 L242,27 L286,18 L328,30 L374,14 L422,24 L468,17 L516,31 L562,15 L612,26 L658,13 L706,25 L752,19 L798,30 L848,16 L896,26 L944,14 L992,28 L1040,17 L1088,25 L1136,13 L1184,28 L1232,18 L1280,26 L1328,15 L1376,27 L1412,20 L1440,24 L1440,54 L0,54 Z"
          fill="rgba(255,255,255,0.55)"
          transform="translate(0, -1.5)"
        />
        {/* Main torn surface */}
        <path
          d="M0,28 L38,22 L76,31 L118,18 L156,26 L198,14 L242,29 L286,20 L328,32 L374,16 L422,26 L468,19 L516,33 L562,17 L612,28 L658,15 L706,27 L752,21 L798,32 L848,18 L896,28 L944,16 L992,30 L1040,19 L1088,27 L1136,15 L1184,30 L1232,20 L1280,28 L1328,17 L1376,29 L1412,22 L1440,26 L1440,54 L0,54 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
