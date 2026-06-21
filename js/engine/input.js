/* ============================================================
   Sloptropica — input.js
   Unified keyboard / mouse / touch input.
   - keys: edge + held state by logical action
   - pointer: position (in canvas coords) + click events
   - on-screen touch controls for mobile
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Input = {
    held: {},        // action -> bool (currently down)
    pressed: {},     // action -> bool (went down this frame)
    released: {},    // action -> bool (went up this frame)
    _down: {},       // raw "is down" for edge detection
    pointer: { x: 0, y: 0, down: false, justDown: false, justUp: false },
    _canvas: null,
    _scaleX: 1, _scaleY: 1,
    anyKeyPressed: false,
    touch: false,
  };

  // logical action -> keyboard codes
  const KEYMAP = {
    left: ["ArrowLeft", "KeyA"],
    right: ["ArrowRight", "KeyD"],
    up: ["ArrowUp", "KeyW"],
    down: ["ArrowDown", "KeyS"],
    jump: ["Space", "ArrowUp", "KeyW", "KeyZ"],
    interact: ["KeyE", "Enter", "KeyF"],
    inventory: ["KeyI", "Tab"],
    map: ["KeyM"],
    pause: ["Escape", "KeyP"],
    confirm: ["Enter", "Space"],
    cancel: ["Escape"],
  };

  const codeToActions = {};
  for (const action in KEYMAP) {
    for (const code of KEYMAP[action]) {
      (codeToActions[code] || (codeToActions[code] = [])).push(action);
    }
  }

  function setDown(action, val) { Input._down[action] = val; }

  Input.init = function (canvas) {
    Input._canvas = canvas;
    // start the cursor at center so idle eyes look forward before the first move
    Input.pointer.x = canvas.width / 2;
    Input.pointer.y = canvas.height / 2;

    window.addEventListener("keydown", (e) => {
      const actions = codeToActions[e.code];
      // Prevent page scroll on arrows/space when canvas focused
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
      if (actions) actions.forEach(a => setDown(a, true));
      Input.anyKeyPressed = true;
      SLOP.Audio && SLOP.Audio.resume && SLOP.Audio.resume();
    });
    window.addEventListener("keyup", (e) => {
      const actions = codeToActions[e.code];
      if (actions) actions.forEach(a => setDown(a, false));
    });

    // Pointer
    function toCanvas(clientX, clientY) {
      const r = canvas.getBoundingClientRect();
      const x = (clientX - r.left) * (canvas.width / r.width);
      const y = (clientY - r.top) * (canvas.height / r.height);
      return { x, y };
    }
    canvas.addEventListener("mousemove", (e) => {
      const p = toCanvas(e.clientX, e.clientY);
      Input.pointer.x = p.x; Input.pointer.y = p.y;
    });
    canvas.addEventListener("mousedown", (e) => {
      const p = toCanvas(e.clientX, e.clientY);
      Input.pointer.x = p.x; Input.pointer.y = p.y;
      Input.pointer.down = true; Input._pointerJustDown = true;
      SLOP.Audio && SLOP.Audio.resume && SLOP.Audio.resume();
    });
    window.addEventListener("mouseup", () => { Input.pointer.down = false; Input._pointerJustUp = true; });

    // Touch
    canvas.addEventListener("touchstart", (e) => {
      Input.touch = true;
      const t = e.changedTouches[0];
      const p = toCanvas(t.clientX, t.clientY);
      Input.pointer.x = p.x; Input.pointer.y = p.y;
      Input.pointer.down = true; Input._pointerJustDown = true;
      SLOP.Audio && SLOP.Audio.resume && SLOP.Audio.resume();
      handleTouchControls(p, true);
      e.preventDefault();
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      const t = e.changedTouches[0];
      const p = toCanvas(t.clientX, t.clientY);
      Input.pointer.x = p.x; Input.pointer.y = p.y;
      handleTouchControls(p, true);
      e.preventDefault();
    }, { passive: false });
    canvas.addEventListener("touchend", (e) => {
      Input.pointer.down = false; Input._pointerJustUp = true;
      clearTouchControls();
      e.preventDefault();
    }, { passive: false });

    console.log("[SLOP] input ready");
  };

  /* ----- on-screen touch control zones (set by world scene) ----- */
  Input.touchControls = null; // {left,right,jump,interact: rect} or null
  function handleTouchControls(p, on) {
    const tc = Input.touchControls;
    if (!tc) return;
    Input._touchHeld = Input._touchHeld || {};
    for (const action in tc) {
      if (SLOP.util.pointInRect(p.x, p.y, tc[action])) {
        if (!Input._touchHeld[action]) setDown(action, true);
        Input._touchHeld[action] = true;
      }
    }
  }
  function clearTouchControls() {
    if (!Input._touchHeld) return;
    for (const action in Input._touchHeld) { setDown(action, false); Input._touchHeld[action] = false; }
  }

  // Programmatic press (used by touch buttons rendered on canvas)
  Input.virtualPress = function (action, on) { setDown(action, on); };

  // call at start of each frame (after game logic reads pressed/released)
  Input.update = function () {
    for (const action in KEYMAP) {
      const down = !!Input._down[action];
      Input.pressed[action] = down && !Input.held[action];
      Input.released[action] = !down && Input.held[action];
      Input.held[action] = down;
    }
    Input.pointer.justDown = !!Input._pointerJustDown;
    Input.pointer.justUp = !!Input._pointerJustUp;
    Input._pointerJustDown = false;
    Input._pointerJustUp = false;
    Input.anyKeyPressed = false;
  };

  // Consume helpers so a press isn't double-handled across systems
  Input.consume = function (action) {
    const v = Input.pressed[action];
    Input.pressed[action] = false;
    return v;
  };
  Input.consumeClick = function () {
    const v = Input.pointer.justDown;
    Input.pointer.justDown = false;
    return v;
  };

  SLOP.Input = Input;
  console.log("[SLOP] input loaded");
})(window.SLOP);
