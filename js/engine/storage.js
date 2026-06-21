/* ============================================================
   Sloptropica — storage.js
   localStorage save/load with graceful fallback to in-memory.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const KEY = "sloptropica.save.v1";
  const SETTINGS_KEY = "sloptropica.settings.v1";

  let memFallback = {};
  let usable = true;
  try {
    const t = "__slop_test__";
    localStorage.setItem(t, "1");
    localStorage.removeItem(t);
  } catch (e) {
    usable = false;
    console.warn("[SLOP] localStorage unavailable, using memory save");
  }

  function read(key) {
    try { return usable ? localStorage.getItem(key) : memFallback[key]; }
    catch (e) { return memFallback[key]; }
  }
  function write(key, val) {
    try { if (usable) localStorage.setItem(key, val); else memFallback[key] = val; }
    catch (e) { memFallback[key] = val; }
  }
  function remove(key) {
    try { if (usable) localStorage.removeItem(key); else delete memFallback[key]; }
    catch (e) { delete memFallback[key]; }
  }

  const Storage = {
    hasSave() { return !!read(KEY); },
    loadSave() {
      const raw = read(KEY);
      if (!raw) return null;
      try { return JSON.parse(raw); }
      catch (e) { console.warn("[SLOP] corrupt save, ignoring"); return null; }
    },
    writeSave(obj) {
      try { write(KEY, JSON.stringify(obj)); return true; }
      catch (e) { console.warn("[SLOP] save failed", e); return false; }
    },
    clearSave() { remove(KEY); },

    loadSettings() {
      const raw = read(SETTINGS_KEY);
      if (!raw) return {};
      try { return JSON.parse(raw); } catch (e) { return {}; }
    },
    writeSettings(obj) {
      try { write(SETTINGS_KEY, JSON.stringify(obj)); } catch (e) {}
    },
  };

  SLOP.Storage = Storage;
  console.log("[SLOP] storage loaded (usable=" + usable + ")");
})(window.SLOP);
