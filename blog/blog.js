const $$ = (s) => [...document.querySelectorAll(s)];

// cursor
const cursor = document.querySelector(".cursor");
let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
(function loop() { cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
document.addEventListener("mouseover", (e) => cursor.classList.toggle("is-link", !!e.target.closest("a, button")));

// reading progress
const prog = document.querySelector(".progress");
addEventListener("scroll", () => { prog.style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100 + "%"; }, { passive: true });

// reveal
const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
$$(".rv").forEach((el) => io.observe(el));

// post list: show the post's image on hover
const peek = document.querySelector(".peek");
if (peek) {
  const img = peek.querySelector("img"), cap = peek.querySelector("span");
  $$(".post a").forEach((a) => {
    a.addEventListener("mouseenter", () => { img.src = a.dataset.img; cap.textContent = a.dataset.caption || ""; peek.classList.add("on"); });
    a.addEventListener("mouseleave", () => peek.classList.remove("on"));
    a.addEventListener("mousemove", (e) => { peek.style.left = Math.min(e.clientX + 190, innerWidth - 160) + "px"; peek.style.top = e.clientY + "px"; });
  });
}
