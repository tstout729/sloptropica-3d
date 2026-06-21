/* ============================================================
   Sloptropica — island: MOUNT GUNK
   "The Great Gunkcano" — climb a pudding volcano, collect 3
   Cooling Crystals, calm the vent, save the slops.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "mount_goop";

  // Shared by all three crystals so the quest advances no matter which order
  // they're collected (whichever is the 3rd grabbed triggers the advance).
  function crystalCollected(a) {
    if (a.has("crystal_1") && a.has("crystal_2") && a.has("crystal_3")) {
      a.advance(2);
      a.toast("That's all 3 crystals. Get back to Prof. Gunkstein.", "#aee3ff");
    } else {
      a.toast("Crystal grabbed. Two more out there somewhere.", "#aee3ff");
    }
  }

  SLOP.defineIsland({
    id: ID,
    name: "Mount Gunk",
    subtitle: "A volcano. Made of pudding. Yes, really.",
    medalColor: "#86c232",
    music: "goop",
    width: 2800,
    groundY: 440,
    worldH: 700,
    mapPos: { x: 640, y: 240 },
    mapColor: "#86c232",
    mapIcon: "mushroom",
    mapVariant: 0,
    requires: ["sloppy_shores"],

    theme: {
      skyTop: "#caa6e0", skyBottom: "#f0d8c0", sun: "#ffd59a",
      hillFar: "#9a8a5a", hillNear: "#7a6a3a",
      ground: "#6a5a3a", groundTop: "#86c232", accent: "#5a8a2a",
    },

    spawns: { default: { x: 130 }, fromMap: { x: 200 } },

    // base ground with goop-pool pits to cross on the way to the slopes
    groundSegments: [[0, 900], [1020, 1560], [1680, 2800]],

    platforms: [
      // --- bridge platforms over the two goop pits ---
      { x: 920, y: 392, w: 90, h: 16, color: "#7a5a3a" },     // over pit 1
      { x: 1590, y: 392, w: 80, h: 16, color: "#7a5a3a" },    // over pit 2

      // --- the ASCENT: ledges & mushroom-cap platforms climbing the gunkcano ---
      // player ~50px tall; every rise here <= 105px, gaps <= 120px
      { x: 1900, y: 400, w: 110, h: 16, color: "#8a6a3a" },   // foot of the climb (gap from ground)
      { x: 2050, y: 320, w: 100, h: 16, color: "#9a7a4a" },   // rise 80
      { x: 1900, y: 248, w: 96, h: 16, color: "#9a7a4a" },    // rise 72 (back-left)
      { x: 2060, y: 178, w: 100, h: 16, color: "#86c232" },   // mushroom-cap ledge, rise 70
      { x: 2230, y: 150, w: 110, h: 16, color: "#86c232" },   // crystal #3 ledge, rise 28 / gap 70
      { x: 2420, y: 130, w: 130, h: 16, color: "#5a8a2a" },   // SUMMIT vent platform, gap 60
    ],

    decor: [
      // ===== BACKGROUND =====
      { type: "cloud", x: 240, y: 80, w: 100, color: "#e8d0ee", layer: "back" },
      { type: "cloud", x: 1500, y: 70, w: 120, color: "#e8d0ee", layer: "back" },
      { type: "house", x: 380, y: 440, w: 170, h: 140, color: "#cdb0e0", roof: "#5a8a2a", label: "GUNKSTEIN LAB", layer: "back" },
      { type: "shop", x: 700, y: 440, w: 150, h: 110, color: "#e0c0d8", label: "SHROOM MART", layer: "back" },
      // the gunkcano cone looming in the back
      { type: "mushroom", x: 2300, y: 440, h: 360, color: "#7c5cbf", layer: "back" },
      { type: "slopTree", x: 1200, y: 440, h: 130, color: "#86c232", layer: "back" },
      { type: "slopTree", x: 2600, y: 440, h: 150, color: "#9a6acc", layer: "back" },

      // ===== MIDGROUND PROPS =====
      { type: "slopTree", x: 180, y: 440, h: 100, color: "#86c232" },
      { type: "slopTree", x: 1100, y: 440, h: 110, color: "#9a6acc" },
      { type: "mushroom", x: 560, y: 440, h: 60, color: "#e84d5b" },
      { type: "mushroom", x: 640, y: 440, h: 44, color: "#ffce4a" },
      { type: "mushroom", x: 1780, y: 440, h: 70, color: "#7c5cbf" },
      { type: "mushroom", x: 2040, y: 320, h: 40, color: "#e84d5b" },     // by ledge
      { type: "mushroom", x: 2250, y: 150, h: 48, color: "#ffce4a" },     // by crystal ledge
      { type: "rock", x: 1000, y: 440, w: 36, color: "#7a7060" },
      { type: "rock", x: 1700, y: 440, w: 44, color: "#7a7060" },
      { type: "rock", x: 2480, y: 130, w: 30, color: "#8a8070" },         // on the summit
      { type: "crate", x: 300, y: 440, w: 30 },
      { type: "crate", x: 330, y: 440, w: 26 },
      { type: "barrel", x: 470, y: 440, color: "#5a8a2a" },
      { type: "barrel", x: 740, y: 440, color: "#86c232" },
      { type: "lamp", x: 250, y: 440, h: 70 },
      { type: "lamp", x: 850, y: 440, h: 70 },
      { type: "fence", x: 420, y: 440, w: 70 },
      { type: "flower", x: 600, y: 440, color: "#7c5cbf" },
      { type: "flower", x: 1140, y: 440, color: "#e84d5b" },
      { type: "grass", x: 200, y: 440 }, { type: "grass", x: 1280, y: 440 }, { type: "grass", x: 1760, y: 440 },
      { type: "bush", x: 1240, y: 440, w: 44, color: "#5a8a2a" },
      // warning signage near the pits and base of the climb
      { type: "sign", x: 880, y: 440, label: "GUNK PIT!" },
      { type: "sign", x: 1640, y: 440, label: "DON'T SLIP" },
      { type: "sign", x: 1850, y: 440, label: "CLIMB UP" },
      { type: "banner", x: 700, y: 150, w: 180, color: "#86c232", label: "MOUNT GUNK" },

      // ===== GOOP IN THE PITS (visual-only hazard look) =====
      { type: "gooPool", x: 960, y: 470, w: 120, color: "#86c232" },
      { type: "gooPool", x: 1620, y: 470, w: 120, color: "#9a6acc" },
      // summit erupting goop dribble
      { type: "gooPool", x: 2485, y: 130, w: 90, color: "#ffd24a" },

      // ===== FOREGROUND =====
      { type: "mushroom", x: 120, y: 460, h: 80, color: "#7c5cbf", layer: "front" },
      { type: "grass", x: 1000, y: 460, layer: "front" },
      { type: "mushroom", x: 2680, y: 460, h: 90, color: "#e84d5b", layer: "front" },
    ],

    items: [
      // Crystal #1 — low, on the first climb ledge
      {
        id: "crystal_1", x: 1955, y: 360, name: "Cooling Crystal",
        icon: "gem", color: "#aee3ff",
        desc: "Cold as a refrigerated slug. One of the three the Prof needs to chill the gunkcano.",
        available: (s) => s.questStep(ID) >= 1,
        onCollect: crystalCollected,
      },
      // Crystal #2 — mid-climb, tucked on the back-left ledge
      {
        id: "crystal_2", x: 1948, y: 208, name: "Cooling Crystal",
        icon: "gem", color: "#aee3ff",
        desc: "Hums an icy little tune. That's two. One left, probably. Counting is hard up here.",
        available: (s) => s.questStep(ID) >= 1,
        onCollect: crystalCollected,
      },
      // Crystal #3 — high, near the summit; collecting all three advances the quest
      {
        id: "crystal_3", x: 2285, y: 110, name: "Cooling Crystal",
        icon: "gem", color: "#aee3ff",
        desc: "The coldest one yet. Hold all three and the vent will finally listen.",
        available: (s) => s.questStep(ID) >= 1,
        onCollect: crystalCollected,
      },
      // Funny extra near the base
      {
        id: "petri_marsh", x: 720, name: "Petrified Marshmallow",
        icon: "mushroom", color: "#f0e0c0",
        desc: "Toasted hard by the eruption of 1847. Still technically a snack.",
      },
    ],

    catalog: {
      goop_jar: { name: "Jar of Pickles", icon: "potion", color: "#86c232", desc: "A jar of crunchy green pickles. The farmer grows them in volcano soil. They taste like fizzy cucumbers." },
    },

    npcs: [
      // ---------- PROFESSOR GOOPSTEIN — quest giver, runs minigame, ender ----------
      {
        id: "goopstein", name: "Prof. Gunkstein", x: 300, facing: 1,
        radius: 84,
        avatar: { skin: "#e0c8a0", hair: "#e8e8e8", hairStyle: 6, shirt: "#5a8a2a", shirtStyle: 3, pants: "#3a3a3a", face: 0, hat: 2, hatColor: "#86c232" },
        indicator: (s) => s.questDone(ID) ? null : (s.questStep(ID) === 2 ? "?" : "!"),
        talk: function (api) {
          if (api.questDone()) return [
            { text: "No eruption! No lava-pudding! Hahaha! I could kiss a beaker right now!", face: 1 },
            "Catch the blimp anytime. Some volcano somewhere is always gurgling.",
          ];
          let s = api.step();
          // safety net: if the player holds all 3 crystals but the step lagged, advance now
          if (s < 2 && api.has("crystal_1") && api.has("crystal_2") && api.has("crystal_3")) { api.advance(2); s = 2; }
          if (s === 0) return [
            { text: "Quick, quick, no time! Gunkstein. Professor. Volcanoes are my whole thing.", face: 0 },
            "See the Gunkcano up there? It is about to blow. Chocolate, butterscotch, all of it.",
            { text: "I can cool it down. I need THREE Cooling Crystals off the slopes first. Can you climb?", face: 0 },
            { text: "Yes! Good! They sit on the ledges and mushroom caps. Whatever you do, avoid the gunk pits!", face: 1, do: (a) => a.advance(1) },
            "Head east, hop the platforms. Fall in the gunk and you just pop back down here. Go go go!",
          ];
          if (s === 1) return [
            { text: "Three of them! Two on the way up, one near the summit. Keep climbing!", face: 0 },
            "Blue, glowy, freezing to the touch. Trust me, you cannot miss them.",
          ];
          if (s === 3) return [
            { text: "You sealed it?! The gurgling stopped! You magnificent slop, you did it!", face: 1 },
            "The whole mountain owes you. Take this. Your Island Medallion. You earned it.",
            { text: "Quietest gunkcano in the chain now. All you. Bravo!", do: (a) => { a.award(); } },
          ];
          // s === 2: has the crystals, run the vent code minigame
          return [
            { text: "All three! You wonderful slop! Right, now for the VENT CODE.", face: 1 },
            "Watch how the gunkcano burps, then burp it back at the vent. Five blasts. Don't blink.",
            {
              choices: [
                {
                  label: "Run the Vent Code", end: true,
                  do: (a) => a.startMinigame("memory", {
                    title: "Vent Code", length: 5, lives: 3,
                    onWin: (b) => { b.advance(3); b.toast("The gunkcano lets out one last happy gurgle...", "#86c232"); },
                    onLose: (b) => b.toast("Wrong! The gunkcano burps at you, offended. Try again.", "#e84d5b"),
                  }),
                },
                { label: "Give me a minute.", end: true },
              ],
            },
          ];
        },
      },

      // ---------- GOOP FARMER ----------
      {
        id: "farmer_glop", name: "Farmer Glop", x: 620, facing: -1,
        avatar: { skin: "#c8a070", hair: "#7a4a2a", hairStyle: 3, shirt: "#caa472", shirtStyle: 1, pants: "#5a8a2a", face: 4, hat: 4, hatColor: "#caa472" },
        talk: function (api) {
          if (api.has("goop_jar")) return ["Enjoy them pickles. Real good on a sandwich. Crunchy as gravel, in a good way."];
          return [
            { text: "Mornin' to ya. Just out here growin' the finest pickles on the whole mountain.", face: 4 },
            "Everyone hollers that a pudding volcano's dangerous. I call it real good garden soil.",
            {
              choices: [
                {
                  label: "Can I have a pickle?",
                  do: (a) => { if (a.give("goop_jar")) a.toast("Got Jar of Pickles!", "#86c232"); },
                  then: ["Here ya go. One Jar of Pickles. Share 'em with a friend, or don't. I'm a farmer, not a cop."],
                },
                { label: "Good soil, huh?", then: ["Mountain rumbles, the dirt turns over, the pickles grow back. Round and round goes the garden."] },
              ],
            },
          ];
        },
      },

      // ---------- MUSHROOM MERCHANT ----------
      {
        id: "fungus_fran", name: "Fungus Fran", x: 760, facing: 1,
        avatar: { skin: "#d8b088", hair: "#c83a8a", hairStyle: 5, shirt: "#e84d5b", shirtStyle: 2, pants: "#3a4a6b", face: 1, hat: 1, hatColor: "#ffce4a" },
        talk: function (api) {
          return [
            { text: "Mushrooms! Get yer mushrooms here! Stomp-proof, eruption-tested, mostly edible!", face: 1 },
            "Them big caps up the slope hold a body's weight just fine. Stand on 'em, climb on up.",
            {
              choices: [
                { label: "Mostly edible?", then: ["Aye, that 'mostly' is doin' a lot of work there. Eat at yer own risk."] },
                { label: "Thanks for the tip!", then: ["Climb safe. And if ya find a Petrified Marshmallow, that ain't mine. Probably ain't."] },
              ],
            },
          ];
        },
      },

      // ---------- PANICKING VILLAGER ----------
      {
        id: "panic_pat", name: "Panicky Pat", x: 1130, facing: 1, scale: 1.0,
        avatar: { skin: "#f0c098", hair: "#3a3a3a", hairStyle: 8, shirt: "#4a90d9", shirtStyle: 0, pants: "#7c5cbf", face: 2, hat: 0 },
        indicator: (s) => s.questDone(ID) ? null : "!",
        talk: function (api) {
          if (api.step() >= 2) return ["You have the crystals?! GO! GO! Calm it down before it gets on my good shoes!"];
          return [
            { text: "AAAH! It gurgled! Did you hear that?! Tell me you heard that! IT GURGLED!", face: 2 },
            "There is so much pudding about to happen to us. So much pudding. I can't.",
            { text: "Please say the Professor has a plan. Please. Oh please oh please.", face: 2 },
          ];
        },
      },

      // ---------- DAREDEVIL GOOP SURFER ----------
      {
        id: "surfer_sludge", name: "Sludge the Surfer", x: 1740, facing: -1,
        avatar: { skin: "#caa070", hair: "#ffce4a", hairStyle: 3, shirt: "#ffce4a", shirtStyle: 4, pants: "#e84d5b", face: 1, hat: 0 },
        talk: function (api) {
          return [
            { text: "Bro. Brooo. You ever surfed warm pudding lava? Changes you, man. Changes your whole soul.", face: 1 },
            "Eruption day's the best wave all year. No way I'm bailing. This is my wave, dude.",
            {
              choices: [
                { label: "That's incredibly unsafe.", then: ["Unsafe's just safe with some spice on it, bro. Hang loose. Stay gooey."] },
                { label: "Any climbing advice?", then: ["Little hops, dude. Ledges go all zig-zaggy. Don't send it too hard. You got this."] },
              ],
            },
          ];
        },
      },

      // ---------- SENTIENT BLOB ----------
      {
        id: "blobby", name: "Blobby", x: 2090, facing: -1, scale: 0.95,
        avatar: { skin: "#86c232", hair: "#000000", hairStyle: 0, shirt: "#5a8a2a", shirtStyle: 0, pants: "#5a8a2a", face: 2, hat: 0 },
        talk: function (api) {
          if (api.step() >= 2) return ["(The blob jiggles at the crystals. Happy jiggle. Definitely a happy jiggle.)"];
          return [
            { text: "(A little green blob blinks up at you, looking faintly amazed to be alive.)", by: "me", face: 2 },
            { text: "...glorp? GLORP! (You get the sense it's just glad you stopped to say hi.)", face: 2 },
            "(There's a crystal on the ledge above. The blob points up with a wobbly little arm.)",
          ];
        },
      },
    ],

    exits: [
      { x: 30, w: 110, to: "map", kind: "blimp", label: "World Map", color: "#86c232" },
    ],

    quest: {
      id: "mount_goop",
      name: "The Great Gunkcano",
      steps: [
        "Talk to Professor Gunkstein",
        "Climb the gunkcano and collect 3 Cooling Crystals",
        "Enter the vent code at the summit",
        "Return to Professor Gunkstein",
      ],
    },
  });

  console.log("[SLOP] island: mount_goop loaded");
})(window.SLOP);
