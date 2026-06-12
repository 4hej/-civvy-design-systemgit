/* Civvy app — icon set (Lucide-style geometry, 1.75 stroke).
   Exposed on window.CivvyIcons. */
(function () {
  const PATHS = {
    home: "M3 9.8 12 2.5l9 7.3V20a1.5 1.5 0 0 1-1.5 1.5H15V14H9v7.5H4.5A1.5 1.5 0 0 1 3 20Z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
    plusSquare: "M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18ZM12 8v8M8 12h8",
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM16.2 7.8l-2.4 6 -6 2.4 2.4-6 6-2.4Z",
    user: "M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z",
    comment: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8Z",
    share: "M22 2 11 13M22 2 15 22l-4-9-9-4 20-7Z",
    bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",
    back: "M15 18l-6-6 6-6",
    chevronRight: "M9 18l6-6-6-6",
    chevronDown: "M6 9l6 6 6-6",
    close: "M18 6 6 18M6 6l12 12",
    check: "M20 6 9 17l-5-5",
    mapPin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
    image: "M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18ZM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M20 15l-5-5L6 19",
    megaphone: "M3 11l16-5v12L3 14ZM11.5 16.8a3 3 0 1 1-5.7-1.6",
    plus: "M12 5v14M5 12h14",
    grid: "M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM13.5 13.5h7v7h-7zM3.5 13.5h7v7h-7z",
    sparkle: "M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4Z",
    send: "M22 2 11 13M22 2 15 22l-4-9-9-4Z",
    target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    handshake: "M11 17l-2 2a1.4 1.4 0 0 1-2-2l2-2M14 16l2 2a1.4 1.4 0 0 0 2-2l-4-4M18 14V9l-4-4-3 3 5 5M6 14l5-5",
    flag: "M4 22V4M4 4c2-1.5 4-1.5 7 0s5 1.5 7 0v9c-2 1.5-4 1.5-7 0s-5-1.5-7 0",
  };

  function Icon({ name, size = 24, stroke = 1.75, fill = "none", color = "currentColor", style }) {
    const d = PATHS[name];
    if (name === "more") {
      return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: color, style },
        React.createElement("circle", { cx: 5, cy: 12, r: 1.6 }),
        React.createElement("circle", { cx: 12, cy: 12, r: 1.6 }),
        React.createElement("circle", { cx: 19, cy: 12, r: 1.6 })
      );
    }
    return React.createElement("svg", {
      width: size, height: size, viewBox: "0 0 24 24",
      fill: fill, stroke: color, strokeWidth: stroke,
      strokeLinecap: "round", strokeLinejoin: "round", style,
    }, React.createElement("path", { d }));
  }

  window.CivvyIcons = { Icon, PATHS };
})();
