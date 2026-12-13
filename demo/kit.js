/* Infinity demo kit: one engine for every themed demo page.
   A page sets window.DEMO = {...} and includes kit.css + kit.js. Everything here is a demo:
   no real orders, payments or messages are sent. */
(function () {
  const D = window.DEMO, $ = s => document.querySelector(s), app = document.getElementById("app");
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const ICON = {
    review: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.6l-5.1 2.6 1-5.6-4.1-4 5.7-.8z"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
    menu: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M9 9h6M9 13h6"/>',
    wifi: '<path d="M2.5 9a14 14 0 0119 0M5.5 12.3a9.5 9.5 0 0113 0M8.6 15.5a5 5 0 016.8 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>',
    pay: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18M7 15h4"/>',
    book: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    game: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/>',
    stamp: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><circle cx="8" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="16" cy="12" r="1.6"/>',
    feedback: '<path d="M4 5h16v11H9l-5 4z"/>',
    whatsapp: '<path d="M4 5h16v11H9l-5 4z"/>',
    call: '<path d="M6.5 3.5l3 .5 1.2 4-2 1.5a12 12 0 006 6l1.5-2 4 1.2.5 3a2 2 0 01-2 2A17 17 0 014.5 5.5a2 2 0 012-2z"/>',
    map: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    room: '<path d="M3 20V8l9-4 9 4v12"/><path d="M9 20v-6h6v6"/>',
    clean: '<path d="M14 3l-1.5 7M8 21l1.5-8h6l1.5 8M7 21h12"/>',
    cab: '<path d="M4 16v-4l2-5h12l2 5v4z"/><circle cx="8" cy="16.5" r="1.6"/><circle cx="16" cy="16.5" r="1.6"/>',
    plans: '<path d="M6 4h12v16l-6-3-6 3z"/>',
    bmi: '<path d="M4 18a8 8 0 0116 0"/><path d="M12 18l4-6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.8-1.6 2-2.4 3.2-2.4s2.4.8 3.2 2.4M14 10h4M14 13h3"/>',
    web: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.5 3.6 8.5s-1 5.9-3.6 8.5c-2.6-2.6-3.6-5.5-3.6-8.5s1-5.9 3.6-8.5z"/>'
  };
  const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.list}</svg>`;

  /* ---------- page ---------- */
  document.title = D.title || D.name;
  const ribbon = D.concept ? `<div class="ribbon">Concept demo by Infinity Technologies for ${esc(D.name)} · not their official page</div>` : `<div class="ribbon">Demo by Infinity Technologies · sample data</div>`;
  const slides = (D.slides || []).map((s, i) => `<div class="slide${i ? "" : " on"}" style="background-image:url('${s.src}');background-position:${s.pos || "50% 50%"}" data-l="${esc(s.label || "")}"></div>`).join("");
  app.innerHTML = `${ribbon}
  <div class="bg" aria-hidden="true">${slides}${D.art || ""}<div class="veil"></div></div>
  <header class="hero">
    ${D.logo ? `<div class="logo">${D.logo}</div>` : ""}
    <p class="eyebrow">${esc(D.eyebrow || "")}</p>
    <h1>${D.h1 || esc(D.name)}</h1>
    <p class="sub">${esc(D.sub || "")}</p>
    ${D.slides && D.slides.length > 1 ? `<p class="room"><b></b><span id="room">${esc(D.slides[0].label || "")}</span><b></b></p>` : ""}
    ${D.status ? `<p class="status"><i></i>${esc(D.status)}</p>` : ""}
  </header>
  ${D.offer ? `<div class="offer"><span>${esc(D.offer.tag || "Today")}</span><b>${esc(D.offer.text)}</b></div>` : ""}
  <main><ul class="svc">${D.services.map((s, i) => `<li style="--i:${i}"><button class="row${s.hl ? " hl" : ""}" data-s="${i}">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      ${window.LOGO_FOR ? LOGO_FOR(s) : ""}<span class="t"><b>${esc(s.title)}</b><i class="bar"></i><span class="h">${ico(s.icon || s.k)}${esc(s.line || "")}</span>${s.small ? `<small>${esc(s.small)}</small>` : ""}</span>
      <span class="go">${esc(s.go || "Open")}</span></button></li>`).join("")}</ul></main>
  <footer><span>Tap powered by <a href="../../services/">Infinity Technologies</a> · 98158 03736</span></footer>
  <div class="sh" id="sh"><div class="pane" id="pane"></div></div><div class="toast" id="toast"></div>`;

  /* background slideshow */
  const sl = [...document.querySelectorAll(".slide")], room = $("#room"); let si = 0;
  if (sl.length > 1) setInterval(() => { if (document.hidden) return; sl[si].classList.remove("on"); si = (si + 1) % sl.length; sl[si].classList.add("on"); if (room) { room.style.opacity = 0; setTimeout(() => { room.textContent = sl[si].dataset.l; room.style.opacity = 1; }, 450); } }, 6000);

  const toast = t => { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2800); };
  const sh = $("#sh"), pane = $("#pane");
  const open = (title, body, after) => { pane.innerHTML = `<div class="ph"><h3>${title}</h3><button class="x" aria-label="Close">×</button></div>${body}`; sh.classList.add("on"); document.body.style.overflow = "hidden"; after && after(pane); };
  const close = () => { sh.classList.remove("on"); document.body.style.overflow = ""; };
  sh.addEventListener("click", e => { if (e.target === sh || e.target.closest(".x")) close(); });
  window.KIT = { open, close, toast, esc, inr };

  /* ---------- services ---------- */
  const H = {
    review(s) {
      open("Rate your visit", `<p class="lead">${esc(s.ask || "How was your visit today?")}</p><div class="stars" id="st">${"<button>★</button>".repeat(5)}</div><div id="rv"></div>`, p => {
        p.querySelector("#st").onclick = e => { const b = e.target.closest("button"); if (!b) return; const n = [...b.parentNode.children].indexOf(b) + 1;
          [...b.parentNode.children].forEach((x, i) => x.classList.toggle("on", i < n));
          p.querySelector("#rv").innerHTML = n >= 4 ? `<p class="ok">Thank you! 🙏 One more tap and your review is on Google.</p><button class="btn" id="g">Post on Google</button>`
            : `<p class="lead">Sorry about that. Tell the manager what went wrong. It goes straight to them.</p><textarea rows="3" placeholder="What can we do better?"></textarea><button class="btn" id="f">Send to manager</button><button class="btn alt" id="g">Post on Google instead</button>`;
          const g = p.querySelector("#g"); if (g) g.onclick = () => { close(); toast(s.google ? "Opening Google reviews…" : "Demo: Google review page opens here"); if (s.google) setTimeout(() => location.href = s.google, 700); };
          const f = p.querySelector("#f"); if (f) f.onclick = () => { close(); toast("Sent to the manager's phone ✓"); }; }; });
    },
    insta(s) {
      const acc = s.accounts || [{ handle: s.handle, name: D.name, url: s.url }];
      open("Follow us", `<div class="ig">${acc.map((a, i) => `<div class="igr">${window.LOGO ? LOGO("instagram") : `<div class="igav">${esc((a.name || "").slice(0, 1))}</div>`}<div><b>${esc(a.name)}</b><small>${esc(a.handle)}</small></div><button class="btn sm" data-u="${esc(a.url || "")}">Follow</button></div>`).join("")}</div>`, p => {
        p.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { if (b.dataset.u) { location.href = b.dataset.u; } else { b.textContent = "Following ✓"; b.classList.add("alt"); toast("Demo: Instagram app opens and follows"); } }); });
    },
    wifi(s) {
      const qd = `WIFI:T:WPA;S:${s.ssid};P:${s.pass};;`;
      open("Free Wi-Fi", `<p class="lead">Scan with the camera to join, or copy the password.</p><div class="wifi"><div class="wq" id="wq"></div><div><small>Network</small><b>${esc(s.ssid)}</b><small>Password</small><b>${esc(s.pass)}</b></div></div><button class="btn" id="cp">Copy password</button><p class="note">On Android, a Wi-Fi tap tag connects with one tap. On iPhone, the QR joins straight away.</p>`, p => {
        if (window.qrcode) { const q = qrcode(0, "M"); q.addData(qd); q.make(); p.querySelector("#wq").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
        p.querySelector("#cp").onclick = () => navigator.clipboard?.writeText(s.pass).then(() => toast("Password copied ✓"), () => toast("Password: " + s.pass)); });
    },
    pay(s) {
      open("Pay by UPI", `<p class="lead">GPay, PhonePe, Paytm or any UPI app.</p><label>Amount (₹)</label><input id="am" inputmode="numeric" placeholder="${esc(s.hint || "Bill amount")}"><button class="btn" id="pg">Pay ${esc(D.name)}</button><p class="note">Demo: no money moves. The real card opens your UPI app with the name filled in.</p>`, p => {
        p.querySelector("#pg").onclick = () => { const a = +p.querySelector("#am").value; if (!a) return toast("Enter the amount"); close(); toast("Demo: UPI app opens to pay " + inr(a)); }; });
    },
    menu(s) {
      const cart = {}, M = D.menu, all = M.flatMap(c => c.items);
      const draw = () => { const n = Object.values(cart).reduce((a, b) => a + b, 0), t = all.reduce((a, it) => a + (cart[it.n] || 0) * it.p, 0);
        pane.querySelectorAll("[data-q]").forEach(el => { const q = cart[el.dataset.q] || 0; el.innerHTML = q ? `<button data-m="-1">−</button><b>${q}</b><button data-m="1">+</button>` : `<button class="add" data-m="1">ADD</button>`; });
        const bar = pane.querySelector("#cb"); bar.hidden = !n; bar.querySelector("span").textContent = `${n} item${n > 1 ? "s" : ""} · ${inr(t)}`; };
      open(esc(s.title || "Menu"), `${s.table ? `<p class="lead">You are at <b>${esc(s.table)}</b>. Your order goes straight to the kitchen.</p>` : ""}<div class="cats">${M.map((c, i) => `<button data-c="${i}">${esc(c.cat)}</button>`).join("")}</div>
        ${M.map((c, i) => `<h4 id="mc${i}">${esc(c.cat)}</h4>${c.items.map(it => `<div class="it">${it.img ? `<img src="${it.img}" alt="">` : `<div class="em">${it.e || "🍽️"}</div>`}<div class="d"><b>${it.v === false ? '<i class="nv"></i>' : it.v ? '<i class="vg"></i>' : ""}${esc(it.n)}</b><small>${esc(it.d || "")}</small><em>${inr(it.p)}</em></div><div class="q" data-q="${esc(it.n)}"></div></div>`).join("")}`).join("")}
        <p class="note">${esc(s.note || "Sample menu and prices for this demo.")}</p>
        <div class="cbar" id="cb" hidden><span></span><button class="btn" id="go">${esc(s.send || "Send to kitchen")}</button></div>`, p => {
        p.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) { const k = b.closest("[data-q]").dataset.q; cart[k] = Math.max(0, (cart[k] || 0) + +b.dataset.m); draw(); }
          const c = e.target.closest("[data-c]"); if (c) p.querySelector("#mc" + c.dataset.c).scrollIntoView({ behavior: "smooth" }); });
        p.querySelector("#go").onclick = () => { const lines = all.filter(it => cart[it.n]).map(it => `${cart[it.n]} × ${it.n}`); track(lines, s); };
        draw(); });
    },
    book(s) {
      open(esc(s.title || "Book"), `<p class="lead">${esc(s.lead || "We confirm on WhatsApp.")}</p><label>Your name</label><input id="bn" placeholder="Name">${(s.fields || []).map((f, i) => `<label>${esc(f.l)}</label>${f.o ? `<select>${f.o.map(o => `<option>${esc(o)}</option>`).join("")}</select>` : `<input type="${f.t || "text"}" value="${esc(f.v || "")}" placeholder="${esc(f.p || "")}">`}`).join("")}<button class="btn" id="bk">${esc(s.btn || "Send request")}</button>`, p => {
        p.querySelector("#bk").onclick = () => { if (!p.querySelector("#bn").value.trim()) return toast("Please write your name"); close(); toast(s.done || "Request sent ✓ You'll get a WhatsApp confirmation"); }; });
    },
    game() {
      open("Play &amp; win", `<div class="gtabs"><button class="on" data-g="spin">Spin &amp; win</button><button data-g="scratch">Scratch card</button></div><div id="gz"></div>`, p => {
        const z = p.querySelector("#gz"), tabs = p.querySelector(".gtabs");
        const spin = () => { const P = D.prizes || ["10% off", "Try again", "Free dessert", "5% off", "Try again", "Free drink"];
          z.innerHTML = `<div class="wheel"><i class="pin"></i><canvas id="wc" width="560" height="560"></canvas></div><p class="won" id="wn"></p><button class="btn" id="sp">Spin</button>`;
          const c = z.querySelector("#wc"), x = c.getContext("2d"), n = P.length, r = 280, cs = getComputedStyle(document.body), cols = [cs.getPropertyValue("--acc"), cs.getPropertyValue("--acc2"), cs.getPropertyValue("--card2") || "#333"];
          P.forEach((t, i) => { const a0 = i * 2 * Math.PI / n - Math.PI / 2, a1 = a0 + 2 * Math.PI / n; x.beginPath(); x.moveTo(r, r); x.arc(r, r, r, a0, a1); x.fillStyle = cols[i % 3].trim() || "#444"; x.fill(); x.save(); x.translate(r, r); x.rotate((a0 + a1) / 2); x.fillStyle = "#fff"; x.font = "600 27px sans-serif"; x.textAlign = "right"; x.fillText(t, r - 24, 9); x.restore(); });
          x.beginPath(); x.arc(r, r, 36, 0, 7); x.fillStyle = "#fff"; x.fill(); let rot = 0, used = false;
          z.querySelector("#sp").onclick = () => { if (used) return toast("One spin per visit 🙂"); used = true; const k = Math.floor(Math.random() * n); rot += 1800 + (360 - (k + .5) * 360 / n); c.style.transform = `rotate(${rot}deg)`;
            setTimeout(() => z.querySelector("#wn").textContent = /try/i.test(P[k]) ? "So close! Try again next visit 🙂" : `🎉 You won: ${P[k]}! Show this at the counter.`, 4200); }; };
        const scratch = () => { const prize = (D.prizes || ["Free dessert"]).filter(t => !/try/i.test(t))[0];
          z.innerHTML = `<div class="scr"><div class="prize">🎁<b>${esc(prize)}</b><small>Show this at the counter</small></div><canvas id="sc" width="560" height="320"></canvas></div><p class="note">Rub the card with your finger.</p>`;
          const c = z.querySelector("#sc"), x = c.getContext("2d"); const g = x.createLinearGradient(0, 0, 560, 320); g.addColorStop(0, "#c9c9c9"); g.addColorStop(.5, "#eee"); g.addColorStop(1, "#aaa"); x.fillStyle = g; x.fillRect(0, 0, 560, 320); x.fillStyle = "#777"; x.font = "600 30px sans-serif"; x.textAlign = "center"; x.fillText("SCRATCH HERE", 280, 170);
          let down = false; const rub = e => { if (!down) return; const b = c.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc((t.clientX - b.left) * 560 / b.width, (t.clientY - b.top) * 320 / b.height, 30, 0, 7); x.fill(); e.preventDefault(); };
          c.addEventListener("pointerdown", e => { down = true; rub(e); }); c.addEventListener("pointermove", rub); addEventListener("pointerup", () => down = false); c.addEventListener("touchmove", rub, { passive: false }); };
        tabs.onclick = e => { const b = e.target.closest("button"); if (!b) return; tabs.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); b.dataset.g === "spin" ? spin() : scratch(); };
        spin(); });
    },
    stamp(s) {
      const K = "stamp_" + D.id; let n = 0; try { n = +localStorage.getItem(K) || 0; } catch (e) {}
      const draw = p => { p.querySelector("#sg").innerHTML = Array.from({ length: s.of || 6 }, (_, i) => `<i class="${i < n ? "on" : ""}">${i < n ? (s.icon || "★") : i + 1}</i>`).join(""); p.querySelector("#sm").textContent = n >= (s.of || 6) ? "🎉 Reward ready! Show this screen at the counter." : `${(s.of || 6) - n} more visit${(s.of || 6) - n > 1 ? "s" : ""} to ${s.reward}`; };
      open("Loyalty card", `<p class="lead">${esc(s.of || 6)} visits = ${esc(s.reward)}</p><div class="stampg" id="sg"></div><p class="ok" id="sm"></p><button class="btn" id="ad">Tap card at the counter (demo: add stamp)</button><button class="btn alt" id="rs">Start again</button>`, p => {
        draw(p); p.querySelector("#ad").onclick = () => { n = Math.min(s.of || 6, n + 1); try { localStorage.setItem(K, n); } catch (e) {} draw(p); };
        p.querySelector("#rs").onclick = () => { n = 0; try { localStorage.setItem(K, 0); } catch (e) {} draw(p); }; });
    },
    feedback() {
      open("Tell the owner", `<p class="lead">Goes straight to the owner's phone, not on Google.</p><div class="stars" id="fs">${"<button>★</button>".repeat(5)}</div><textarea rows="3" placeholder="Your message"></textarea><button class="btn" id="fb">Send</button>`, p => {
        let n = 0; p.querySelector("#fs").onclick = e => { const b = e.target.closest("button"); if (!b) return; n = [...b.parentNode.children].indexOf(b) + 1; [...b.parentNode.children].forEach((x, i) => x.classList.toggle("on", i < n)); };
        p.querySelector("#fb").onclick = () => { if (!n) return toast("Tap the stars first"); close(); toast("Sent to the owner ✓"); }; });
    },
    list(s) { open(esc(s.title), `${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ""}<div class="lst">${s.items.map(it => `<div class="li"><span>${it[0]}</span><div><b>${esc(it[1])}</b><small>${esc(it[2] || "")}</small></div>${it[3] ? `<em>${esc(it[3])}</em>` : ""}</div>`).join("")}</div>${s.btn ? `<button class="btn" id="lb">${esc(s.btn)}</button>` : ""}`, p => { const b = p.querySelector("#lb"); if (b) b.onclick = () => { close(); toast(s.done || "Request sent ✓"); }; }); },
    requests(s) {
      const on = new Set();
      open(esc(s.title), `<p class="lead">${esc(s.lead || "")}</p><div class="chips">${s.items.map((t, i) => `<button data-i="${i}">${esc(t)}</button>`).join("")}</div><button class="btn" id="rq">Send request</button>`, p => {
        p.querySelector(".chips").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle("on"); };
        p.querySelector("#rq").onclick = () => { if (!on.size) return toast("Tap what you need first"); close(); toast(s.done || "Request sent ✓"); }; });
    },
    bmi() {
      open("BMI check", `<div class="two"><div><label>Height (cm)</label><input id="h" inputmode="numeric" value="170"></div><div><label>Weight (kg)</label><input id="w" inputmode="numeric" value="72"></div></div><button class="btn" id="bc">Check</button><p class="ok" id="br"></p>`, p => {
        p.querySelector("#bc").onclick = () => { const h = +p.querySelector("#h").value / 100, w = +p.querySelector("#w").value; if (!h || !w) return; const b = w / (h * h), t = b < 18.5 ? "Underweight" : b < 25 ? "Healthy" : b < 30 ? "Overweight" : "Obese";
          p.querySelector("#br").textContent = `Your BMI is ${b.toFixed(1)} · ${t}. Ask a trainer for a free plan.`; }; });
    },
    link(s) { if (s.url) location.href = s.url; else toast("Demo: " + (s.demo || "opens")); },
    whatsapp(s) { toast("Demo: WhatsApp opens a chat with " + D.name + (s.msg ? " · message typed: \u201c" + s.msg + "\u201d" : "")); },
    call(s) { toast("Demo: the phone dials " + (s.who || D.name)); },
    map(s) { toast("Demo: Google Maps opens the route to " + (s.place || D.name)); }
  };
  function track(lines, s) {
    const steps = [["✅", "Order received", "The kitchen has your order"], ["👨‍🍳", "Being prepared", "Fresh, made now"], ["🛎️", s.readyText || "Ready, coming to you", s.table || ""]];
    open("Your order", `<div class="ord">${lines.map(l => `<div>${esc(l)}</div>`).join("")}</div><div class="trk" id="tk"></div><p class="note">Demo: in the real system this order appears on the kitchen screen.</p>`, p => {
      let k = 0; const dr = () => p.querySelector("#tk").innerHTML = steps.map((x, i) => `<div class="${i <= k ? "on" : ""}"><span>${x[0]}</span><b>${x[1]}</b><small>${i <= k ? x[2] : "Waiting"}</small></div>`).join("");
      dr(); const t = setInterval(() => { k++; dr(); if (k >= 2) clearInterval(t); }, 2600); });
  }
  app.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (!b) return; const s = D.services[+b.dataset.s]; (H[s.k] || H.link)(s); });
  /* open a service directly from the URL: page.html#wifi */
  const hs = location.hash.slice(1); if (hs) { const i = D.services.findIndex(s => s.k === hs || s.id === hs); if (i >= 0) setTimeout(() => (H[D.services[i].k] || H.link)(D.services[i]), 900); }
})();
