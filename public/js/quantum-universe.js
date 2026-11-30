/* Clean White Corporate Canvas Nullifier */
(function () {
  "use strict";
  function initQuantumUniverse() {
    const canvas = document.getElementById("quantum-universe-canvas");
    if (canvas) {
      canvas.style.display = "none";
      canvas.style.opacity = "0";
      canvas.style.background = "#ffffff";
    }
    const neural = document.getElementById("neural-motion-canvas");
    if (neural) {
      neural.style.display = "none";
      neural.style.opacity = "0";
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
