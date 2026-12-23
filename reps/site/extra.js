/* The Reps Fitness website, Dec 2026 additions:
   trainers, transformations, class timetable, gallery + video tour, events (each shows only when the gym's
   real details are in shared.js), free-trial day & time slot, and "install as app". */
(function(){
"use strict";
const $ = id => document.getElementById(id), G = window.GYM || {};
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const show = (id, html) => { const el = $(id); if (!el || !html) return; const box = el.querySelector("[data-fill]"); if (box) box.innerHTML = html; el.hidden = false; };

/* coaches: GYM.team = [{ name, role, years, photo, insta }] */
if ((G.team || []).length) show("team", G.team.map(t => `<div class="tcard">${t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy">` : `<div class="tav">${esc(t.name.split(" ").map(x => x[0]).join("").slice(0, 2))}</div>`}
  <div><p class="t">${esc(t.name)}</p><p class="d">${esc(t.role || "")}${t.years ? ` · ${esc(t.years)}` : ""}</p>${t.insta ? `<a class="d" href="${esc(t.insta)}" target="_blank" rel="noopener">Instagram ↗</a>` : ""}</div></div>`).join(""));

/* transformations: GYM.stories = [{ name, before, after, text, time }] (photos only with the member's permission) */
if ((G.stories || []).length) show("stories", G.stories.map(s => `<div class="scard"><div class="ba"><figure><img src="${esc(s.before)}" alt="" loading="lazy"><figcaption>Before</figcaption></figure><figure><img src="${esc(s.after)}" alt="" loading="lazy"><figcaption>After</figcaption></figure></div>
  <p class="t">${esc(s.name)}${s.time ? ` <span class="d">· ${esc(s.time)}</span>` : ""}</p>${s.text ? `<p class="d">“${esc(s.text)}”</p>` : ""}</div>`).join(""));

/* timetable: GYM.classes = { 1: [["07:00","08:00","Yoga","Coach name"], …], … }  (0 = Sunday) */
const C = G.classes || {}, days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
if (Object.values(C).some(a => a && a.length)) { const t12 = s => { const [h, m] = s.split(":").map(Number); return `${(h % 12) || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`; }, td = new Date().getDay();
  show("classes", `<div class="ttabs">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-d="${d}" class="${d === td ? "on" : ""}">${days[d]}</button>`).join("")}</div><div class="tlist" id="tlist"></div>`);
  const draw = d => { $("tlist").innerHTML = (C[d] || []).map(c => `<div class="trow"><b>${t12(c[0])} – ${t12(c[1])}</b><span>${esc(c[2])}</span><small>${esc(c[3] || "")}</small></div>`).join("") || '<p class="d">No classes on this day</p>';
    document.querySelectorAll("#classes .ttabs button").forEach(b => b.classList.toggle("on", +b.dataset.d === d)); };
  document.querySelectorAll("#classes .ttabs button").forEach(b => b.onclick = () => draw(+b.dataset.d)); draw(td); }

/* gallery: GYM.gallery = ["img/gym1.jpg", …], GYM.video = "https://www.instagram.com/reel/…" or a YouTube link */
if ((G.gallery || []).length || G.video) { show("gallery", `${(G.gallery || []).length ? `<div class="gal">${G.gallery.map(src => `<button type="button" class="gi"><img src="${esc(src)}" alt="Inside The Reps Fitness" loading="lazy"></button>`).join("")}</div>` : ""}
  ${G.video ? `<a class="pill pill--start" style="margin-top:22px;display:inline-flex" href="${esc(G.video)}" target="_blank" rel="noopener">▶ Watch the video tour</a>` : ""}`);
  document.querySelectorAll("#gallery .gi").forEach(b => b.onclick = () => { const o = document.createElement("div"); o.className = "lbox"; o.innerHTML = `<img src="${b.querySelector("img").src}" alt="">`; o.onclick = () => o.remove(); document.body.appendChild(o); }); }

/* events: GYM.events = [{ date: "2026-12-25", title, text, photo }] newest first */
if ((G.events || []).length) show("events", G.events.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).map(e => `<div class="ecard">${e.photo ? `<img src="${esc(e.photo)}" alt="" loading="lazy">` : ""}<div><small>${e.date ? new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}</small><p class="t">${esc(e.title)}</p>${e.text ? `<p class="d">${esc(e.text)}</p>` : ""}</div></div>`).join(""));

/* free trial: pick a day and a time slot */
const tdBox = document.querySelector('[data-group="tDay"]');
if (tdBox) { const now = new Date(); tdBox.innerHTML = [...Array(7)].map((_, i) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); return `<button type="button" data-v="${d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}" class="${i === 0 ? "on" : ""}">${i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" })}</button>`; }).join(""); }
const pickV = g => { const b = document.querySelector(`[data-group=${g}] .on`); return b ? (b.dataset.v || b.textContent) : "-"; };
if ($("trialSend")) $("trialSend").onclick = () => { const ph = ($("tPhone") || {}).value || "";
  window.open(`https://wa.me/${G.whatsapp}?text=${encodeURIComponent(`Hi The Reps Fitness! I'd like to book a free trial session.\nName: ${$("tName").value || "-"}${ph ? "\nPhone: " + ph : ""}\nDay: ${pickV("tDay")}\nTime: ${pickV("tTime")}`)}`, "_blank"); };

/* install as an app (home-screen icon, works offline for the main pages) */
if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
let prompt0 = null; addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt0 = e; const b = $("instB"); if (b) b.hidden = false; });
if ($("instB")) $("instB").onclick = async () => { if (!prompt0) return; prompt0.prompt(); await prompt0.userChoice.catch(() => {}); prompt0 = null; $("instB").hidden = true; };
})();
