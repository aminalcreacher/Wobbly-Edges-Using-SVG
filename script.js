const turbulence = document.getElementById("turbulence");

setInterval(wobble, 125);
setInterval(jitter, 375);

function wobble() {
  turbulence.seed.baseVal++;
}
function jitter() {
  const x = Math.random() * 10000;
  const y = Math.random() * 10000;
  document.body.style.setProperty("--tex-pos", `${x}px ${y}px`);
}
