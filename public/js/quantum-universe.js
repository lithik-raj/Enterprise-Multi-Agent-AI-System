/* Calm canvas backdrop (quantum nebula glow removed per unslop visual pass) */
(function () {
  "use strict";
  function initQuantumUniverse() {
    const canvas = document.getElementById("quantum-universe-canvas");
    if (canvas) {
      canvas.style.background = "#07080d";
      canvas.style.opacity = "1";
    }
    window.QUANTUM_UNIVERSE_ACTIVE = false;
  }
  function triggerFallback() {
    initQuantumUniverse();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuantumUniverse);
  } else {
    initQuantumUniverse();
  }
  window.initQuantumUniverse = initQuantumUniverse;
  window.triggerFallback = triggerFallback;
})();
