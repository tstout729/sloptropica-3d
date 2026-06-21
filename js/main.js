/* ============================================================
   Sloptropica — main.js
   Boot, canvas fitting, scene manager and the game loop.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Game = {
    canvas: null, ctx: null,
    W: 960, H: 540,
    scene: null,
    last: 0,
    running: false,
    _errCount: 0,

    setScene(scene) {
      try { if (this.scene && this.scene.exit) this.scene.exit(); } catch (e) { console.error(e); }
      this.scene = scene;
      try { if (scene && scene.enter) scene.enter(this); } catch (e) { console.error("scene enter error", e); }
    },

    fit() {
      const margin = 0;
      const vw = window.innerWidth - margin, vh = window.innerHeight - margin;
      const aspect = this.W / this.H;
      let w = vw, h = vw / aspect;
      if (h > vh) { h = vh; w = vh * aspect; }
      this.canvas.style.width = Math.floor(w) + "px";
      this.canvas.style.height = Math.floor(h) + "px";
      const ov = document.getElementById("overlay");
      if (ov) {
        const r = this.canvas.getBoundingClientRect();
        ov.style.left = r.left + "px"; ov.style.top = r.top + "px";
        ov.style.width = r.width + "px"; ov.style.height = r.height + "px";
      }
    },

    loop(now) {
      if (!Game.running) return;
      requestAnimationFrame(Game.loop);
      let dt = (now - Game.last) / 1000;
      Game.last = now;
      if (!isFinite(dt) || dt < 0) dt = 0;
      if (dt > 0.05) dt = 0.05; // clamp big stalls

      const ctx = Game.ctx;
      try {
        if (Game.scene && Game.scene.update) Game.scene.update(dt, Game);
      } catch (e) {
        console.error("update error", e); Game._errCount++;
      }
      try {
        if (Game.scene && Game.scene.draw) Game.scene.draw(ctx, Game);
      } catch (e) {
        console.error("draw error", e); Game._errCount++;
        ctx.fillStyle = "#1a0d0d"; ctx.fillRect(0, 0, Game.W, Game.H);
        SLOP.Draw.text(ctx, "Oops — a slop slipped. Check console.", Game.W / 2, Game.H / 2, { size: 18, align: "center", fill: "#fff" });
      }
      // input bookkeeping AFTER scene consumed this frame's edges
      SLOP.Input.update();
    },

    start() {
      this.canvas = document.getElementById("game");
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.textBaseline = "alphabetic";

      SLOP.Input.init(this.canvas);
      window.addEventListener("resize", () => this.fit());
      this.fit();

      // settings
      const settings = SLOP.Storage.loadSettings();
      SLOP.Audio.setMuted(!!settings.muted);

      // pause music on tab hide
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) SLOP.Audio.stopMusic();
        else if (this.scene && this.scene.island) SLOP.Audio.playMusic(this.scene.island.music || "home");
        else if (this.scene && this.scene.music) SLOP.Audio.playMusic(this.scene.music);
      });

      // fade out loader
      const loader = document.getElementById("loading");
      const fill = loader && loader.querySelector(".fill");
      if (fill) fill.style.width = "100%";
      setTimeout(() => { if (loader) loader.classList.add("hidden"); }, 350);

      this.running = true;
      this.last = performance.now();
      requestAnimationFrame(Game.loop);

      // first scene
      this.setScene(new SLOP.TitleScene());
      console.log("[SLOP] game started");
    },
  };

  SLOP.Game = Game;

  function boot() {
    try { Game.start(); }
    catch (e) {
      console.error("BOOT FAILED", e);
      const c = document.getElementById("game");
      if (c) { const x = c.getContext("2d"); x.fillStyle = "#300"; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "#fff"; x.font = "16px sans-serif"; x.fillText("Boot failed: " + e.message, 20, 40); }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window.SLOP);
