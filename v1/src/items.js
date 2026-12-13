// ============================================================
// ITEMS — icons are drawn in a 64×64 box
// ============================================================
const ITEMS = {
  honey: { name: 'Wild Honey', desc: 'A sticky jar from the cliff hives. The bees were not thrilled.', icon(c) {
    rr(c, 14, 20, 36, 36, 10); fs(c, '#ffb92e'); rr(c, 12, 12, 40, 10, 3); fs(c, '#c98a5a');
    c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, 20, 28, 6, 18, 3); c.fill();
    c.beginPath(); c.moveTo(14, 26); c.quadraticCurveTo(24, 36, 30, 26); c.quadraticCurveTo(38, 34, 50, 26); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); } },
  bun: { name: 'Honey Bun', desc: 'Warm, sticky and swirled. Juniper says crabs adore them.', icon(c) {
    ell(c, 32, 38, 24, 16); fs(c, '#e9a45a'); c.beginPath(); for (let a = 0; a < 12; a += 0.3) c.lineTo(32 + Math.cos(a) * a * 1.6, 36 + Math.sin(a) * a * 1); c.lineWidth = 3; c.strokeStyle = '#a0623d'; c.stroke();
    c.fillStyle = '#ffd25a'; ell(c, 26, 28, 8, 3); c.fill(); } },
  gearL: { name: 'Big Brass Gear', desc: 'The clock’s main wheel. Juniper used it as a pie weight.', icon(c) { gearShape(c, 32, 32, 20, 10, 0.2, '#e0b04e'); } },
  gearM: { name: 'Middle Brass Gear', desc: 'Pried from the claws of a very vain crab.', icon(c) { gearShape(c, 32, 32, 16, 8, 0.3, '#d9a440'); } },
  gearS: { name: 'Little Brass Gear', desc: 'Found in a gull nest at the top of the lighthouse.', icon(c) { gearShape(c, 32, 32, 12, 7, 0.1, '#f0c25e'); } },
  jar: { name: 'Firefly Jar', desc: 'Ranger Fern’s jar. Holds up to five fireflies.', icon(c) {
    const n = (S && S.flags.flies) || 0;
    rr(c, 16, 16, 32, 40, 10); fs(c, 'rgba(200,240,255,.55)'); rr(c, 14, 10, 36, 9, 3); fs(c, '#8a6a44');
    for (let i = 0; i < n; i++) { const rg = c.createRadialGradient(22 + (i % 3) * 10, 30 + (i / 3 | 0) * 12, 0, 22 + (i % 3) * 10, 30 + (i / 3 | 0) * 12, 8); rg.addColorStop(0, '#fbffb0'); rg.addColorStop(1, 'rgba(240,255,140,0)'); c.fillStyle = rg; circ(c, 22 + (i % 3) * 10, 30 + (i / 3 | 0) * 12, 8); c.fill(); }
    c.fillStyle = INK; c.font = '700 13px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText(`${n}/5`, 32, 54); } },
  rope: { name: 'Glowvine Rope', desc: 'A coil of luminous vine. Stronger than it looks.', icon(c) {
    for (let i = 0; i < 3; i++) { ell(c, 32, 32 + i * 3, 20 - i * 4, 14 - i * 3); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#6fe0b8'; c.stroke(); } } },
  cocoa: { name: 'Hot Cocoa', desc: 'Steaming, with three marshmallows. Do not let it go cold.', icon(c) {
    rr(c, 14, 22, 32, 32, 6); fs(c, '#e8524a'); c.beginPath(); c.arc(48, 36, 8, -1.3, 1.3); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = '#e8524a'; c.stroke();
    ell(c, 30, 23, 15, 4); fs(c, '#6a3a22', 2); circ(c, 24, 21, 4); fs(c, '#fff', 1.5); circ(c, 33, 20, 4); fs(c, '#fff', 1.5);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(26, 14); c.quadraticCurveTo(22, 8, 28, 4); c.moveTo(36, 14); c.quadraticCurveTo(32, 8, 38, 4); c.stroke(); } },
  keycard: { name: 'Roof Keycard', desc: 'Property of Frostgear Weather Station. Smells faintly of penguin.', icon(c) {
    rr(c, 10, 18, 44, 30, 5); fs(c, '#62c6c9'); rr(c, 16, 24, 14, 10, 2); fs(c, '#ffd25a', 2);
    c.fillStyle = INK; c.fillRect(16, 40, 32, 3); c.fillRect(34, 26, 14, 3); } },
  crystal: { name: 'Tuning Crystal', desc: 'Hums a single perfect note. Nimbus needs it to think straight.', icon(c) {
    c.beginPath(); c.moveTo(32, 6); c.lineTo(48, 26); c.lineTo(32, 58); c.lineTo(16, 26); c.closePath(); fs(c, '#a8f0ff');
    c.beginPath(); c.moveTo(16, 26); c.lineTo(48, 26); c.moveTo(32, 6); c.lineTo(32, 58); c.lineWidth = 1.5; c.strokeStyle = 'rgba(34,28,53,.5)'; c.stroke(); } },
};
