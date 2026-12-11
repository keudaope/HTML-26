const nayta = document.getElementById("nayta");
const sulje = document.querySelector("#sulje");
const tulos = document.querySelector("#tulos");
const edistyminen = document.getElementById("edistyminen");
let timer;
let leveys = 0;
let aika = 3000;

function show(value) {
  tulos.textContent = value;
}
function suljettu() {
  clearTimeout(timer);
  cancelAnimationFrame(kehys);
  timeleft.value = 0;
  show("Suljettu");
}
nayta.addEventListener("click", (delay) => {
  suljettu();
  show("Tämän tekstin pitäisi näkyä 3 sekuntia");
  timer = setTimeout(() => {
    show("");
  }, aika);
  siirra(aika);
});
function siirra(delay) {
  let end = Date.now() + delay;
  let kehys = () => {
    let timeleft = Math.max(0, end - Date.now());
    edistyminen.style.width = (100 * timeleft) / delay + "%";
    edistyminen.innerHTML = (timeleft / 1000).toFixed(1) + "%";
    if (timeleft === 0) return;
    requestAnimationFrame(kehys);
  };
  requestAnimationFrame(kehys);
}

sulje.addEventListener("click", () => {
  suljettu(timer);
  cancelAnimationFrame(kehys);
  show("");
});
