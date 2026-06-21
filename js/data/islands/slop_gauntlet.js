/* ============================================================
   Sloptropica — island: THE SLOP GAUNTLET
   A long, hard, optional platforming challenge built on the
   moving-platform / hazard / checkpoint engine features.
   Fall or touch spikes/goo -> back to the last checkpoint flag.
   Reach the summit for a Trophy + Medallion.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "slop_gauntlet";
  const GY = 560, WH = 920, WIDTH = 4300;

  const plats = [];
  const hazards = [];
  const movers = [];
  const checkpoints = [];
  const decor = [];
  const items = [];

  // solid start ground (also stops registry.js from auto-adding a full floor)
  plats.push({ x: 0, y: GY, w: 360, h: WH - GY, type: "ground", color: "#c7a86a" });

  // ---- the running section: a chain of floating ledges over the void ----
  let px = 360, py = GY;
  function hop(w, gap, y, cp) {
    const x = px + gap;
    plats.push({ x, y, w, color: "#b07c42" });
    px = x + w; py = y;   // track right edge so `gap` is the true gap between ledges
    if (cp) checkpoints.push({ x: x + w / 2, y });
  }
  hop(90, 90, 520);
  hop(90, 100, 486);
  hop(80, 100, 516);
  hop(80, 100, 456);
  hop(90, 100, 456, true);   // CP 1
  hop(110, 110, 482);
  hop(80, 100, 432);
  hop(80, 110, 472);
  hop(80, 110, 422);
  hop(120, 110, 470, true);  // CP 2  (right edge ~2290)

  // ---- moving-platform crossing over a goo channel (~930px void) ----
  movers.push({ x: 2440, y: 470, w: 100, axis: "x", range: 260, speed: 80, phase: 0, color: "#caa05a" });
  movers.push({ x: 2760, y: 440, w: 100, axis: "x", range: 240, speed: 70, phase: 0.5, color: "#caa05a" });
  movers.push({ x: 3020, y: 470, w: 100, axis: "x", range: 200, speed: 60, phase: 0.25, color: "#caa05a" });
  hazards.push({ x: 2300, y: 720, w: 930, h: 40, type: "goo", color: "#86c232" });
  plats.push({ x: 3220, y: 470, w: 160, color: "#8a8f99" });            // landing
  checkpoints.push({ x: 3300, y: 470 });                                 // CP 3

  // ---- the climb: a zig-zag up the spire ----
  plats.push({ x: 3380, y: 400, w: 90, color: "#8a8f99" });
  plats.push({ x: 3250, y: 320, w: 90, color: "#8a8f99" });
  plats.push({ x: 3390, y: 240, w: 90, color: "#8a8f99" });
  plats.push({ x: 3250, y: 160, w: 90, color: "#8a8f99" });
  plats.push({ x: 3390, y: 90, w: 100, color: "#8a8f99" });
  checkpoints.push({ x: 3440, y: 90 });                                  // CP 4

  // ---- the vertical lift to the summit ----
  movers.push({ x: 3580, y: 200, w: 110, axis: "y", range: 260, speed: 70, phase: 0, color: "#caa05a" });

  // ---- summit ----
  plats.push({ x: 3640, y: 70, w: 320, h: WH - 70, type: "ground", color: "#9aa0aa" });

  // a death-floor of spikes so any fall snaps you back fast (and looks mean)
  hazards.push({ x: 360, y: WH - 40, w: WIDTH - 360, h: 40, type: "spike", color: "#9aa6b2" });

  // one optional collectible halfway, for the brave
  items.push({ id: "gauntlet_token", x: 3300, y: 430, name: "Gauntlet Token", icon: "coin", color: "#ffce4a", desc: "Halfway badge. You kept it together past the moving platforms." });

  // ---- decor ----
  for (let i = 0; i < 14; i++) decor.push({ type: "cloud", x: (i * 470) % WIDTH, y: 40 + (i * 97) % 360, w: 60 + (i % 4) * 18, layer: "back" });
  decor.push({ type: "banner", x: 180, y: 470, w: 200, color: "#e84d5b", label: "THE GAUNTLET" });
  decor.push({ type: "sign", x: 300, y: GY, label: "HARD MODE →" });
  decor.push({ type: "flag", x: 3700, y: 70, h: 60, color: "#ffce4a" });
  decor.push({ type: "flag", x: 3900, y: 70, h: 50, color: "#7ec850" });
  decor.push({ type: "banner", x: 3800, y: 18, w: 220, color: "#7ec850", label: "SUMMIT!" });
  decor.push({ type: "pedestal", x: 3860, y: 70, color: "#ffce4a" });

  SLOP.defineIsland({
    id: ID,
    name: "The Slop Gauntlet",
    subtitle: "A long, mean climb. Bring patience.",
    medalColor: "#ffce4a",
    music: "shores",
    width: WIDTH,
    groundY: GY,
    worldH: WH,
    mapPos: { x: 700, y: 450 },
    mapColor: "#caa05a",
    mapIcon: "flag",
    requires: ["home"],

    theme: {
      skyTop: "#5fb0e6", skyBottom: "#cdeeff", sun: "#fff3b0",
      hillFar: "#8fb6cf", hillNear: "#6f9bbb",
      ground: "#8a6a44", groundTop: "#b07c42", accent: "#caa05a",
    },

    spawns: { default: { x: 140 }, fromMap: { x: 140 } },

    platforms: plats,
    movers: movers,
    hazards: hazards,
    checkpoints: checkpoints,
    decor: decor,
    items: items,

    catalog: {
      gauntlet_trophy: { name: "Golden Slop Trophy", icon: "crown", color: "#ffce4a", desc: "Proof you beat the Gauntlet. Heavier than it looks." },
    },

    npcs: [
      {
        id: "gritz", name: "Gatekeeper Gritz", x: 190, facing: 1, y: GY,
        avatar: { skin: "#b5793a", hair: "#2b2118", hairStyle: 2, shirt: "#3a3f4a", shirtStyle: 3, pants: "#2b2118", face: 4, hat: 1, hatColor: "#ffce4a" },
        indicator: () => "?",
        dialogue: [
          "So you want the Gauntlet. It's long, it's mean, and it will not be hurried.",
          "Touch a green flag and it banks your spot. Fall, and you wake up back there. You'll fall plenty.",
          "Spikes and goo bounce you back too. Ride the moving platforms, climb the spire, reach the top.",
          "The Keeper's waitin' up there with somethin' shiny. Off you go. Try not to cry.",
        ],
      },
      {
        id: "keeper", name: "The Keeper", x: 3790, facing: -1, y: 70, radius: 90,
        avatar: { skin: "#eab38a", hair: "#dddddd", hairStyle: 8, shirt: "#ffce4a", shirtStyle: 3, pants: "#3a3f4a", face: 5, hat: 3, hatColor: "#ffce4a" },
        indicator: (s) => s.questDone(ID) ? null : "!",
        talk: function (api) {
          if (api.questDone()) return ["You came back up? For fun?? You magnificent weirdo. The view's all yours."];
          return [
            { text: "...you made it. The whole Gauntlet. I genuinely did not expect that.", face: 2 },
            "Most slops tap out at the moving platforms. Or the spire. Or the part where they fall in the goo for the tenth time.",
            { text: "Take the Golden Slop Trophy. And a Medallion. You earned every single pixel of it.", do: (a) => { a.give("gauntlet_trophy"); a.award(); } },
          ];
        },
      },
    ],

    exits: [
      { x: 3940, w: 120, to: "map", kind: "blimp", label: "World Map", color: "#ffce4a" },
    ],

    quest: {
      id: "gauntlet_quest",
      name: "The Slop Gauntlet",
      steps: ["Reach the summit (the whole way up)"],
    },
  });

  console.log("[SLOP] island: slop_gauntlet loaded");
})(window.SLOP);
