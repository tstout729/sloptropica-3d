/* ============================================================
   Sloptropica — island registry finalizer.
   Loaded LAST among island files. Validates each island and
   fills in safe defaults so a malformed island can't crash boot.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const list = SLOP.Islands.list();
  const W = 960;
  const fallbackPositions = [
    { x: 180, y: 230 }, { x: 380, y: 330 }, { x: 600, y: 230 }, { x: 800, y: 340 },
    { x: 300, y: 420 }, { x: 660, y: 420 },
  ];

  list.forEach((isl, i) => {
    if (!isl.id) { console.warn("island missing id, dropping", isl); return; }
    if (!isl.name) isl.name = SLOP.util.titleCase(isl.id);
    if (!isl.mapPos) isl.mapPos = fallbackPositions[i % fallbackPositions.length];
    if (isl.width == null) isl.width = 2400;
    if (isl.groundY == null) isl.groundY = 430;
    if (isl.worldH == null) isl.worldH = isl.groundY + 220;
    if (!isl.medalColor) isl.medalColor = "#ffce4a";
    if (!isl.music) isl.music = "home";
    if (!Array.isArray(isl.requires)) isl.requires = [];
    // ensure there is at least *some* floor so a player can never fall forever
    if ((!isl.groundSegments || !isl.groundSegments.length) &&
        !(isl.platforms || []).some(p => p.type === "ground")) {
      isl.groundSegments = [[0, isl.width]];
    }
    // ensure a way off the island
    if (!isl.exits || !isl.exits.length) {
      isl.exits = [{ x: isl.width - 160, w: 130, to: "map", kind: "blimp", label: "World Map" }];
    }
  });

  console.log("[SLOP] islands registered:", list.map(i => i.id).join(", "));
})(window.SLOP);
