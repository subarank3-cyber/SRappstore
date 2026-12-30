const APK = "https://drive.google.com/file/d/15g5Vm-irlo62c4bql0hbvrSYey_HRlOv/view?usp=drivesdk";
const TELEGRAM = "https://t.me/sr_app_store";

for (const [selector, url] of [[".apk", APK], [".tg", TELEGRAM]]) {
  document.querySelectorAll(selector).forEach(a => {
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
  });
}

const toggle = (button, panel) => {
  panel.hidden = !panel.hidden;
  button.setAttribute("aria-expanded", !panel.hidden);
};
menuBtn.onclick = () => toggle(menuBtn, menu);
menu.onclick = e => { if (e.target.closest("a")) toggle(menuBtn, menu); };

// floating dots behind the page
const ctx = bg.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dots = Array.from({ length: 35 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, v: .0002 + Math.random() * .0005 }));
const resize = () => { bg.width = innerWidth; bg.height = innerHeight; };
addEventListener("resize", () => { resize(); if (still) draw(); });
resize();

function draw() {
  ctx.clearRect(0, 0, bg.width, bg.height);
  ctx.fillStyle = "rgba(37,99,235,.3)";
  for (const d of dots) {
    if (!still) d.y = (d.y - d.v + 1) % 1;
    ctx.beginPath();
    ctx.arc(d.x * bg.width, d.y * bg.height, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!still) requestAnimationFrame(draw);
}
draw();

// close the menu on an outside tap or the Escape key
const closeMenu = () => { if (!menu.hidden) toggle(menuBtn, menu); };
document.addEventListener("click", e => { if (!e.target.closest("header")) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
