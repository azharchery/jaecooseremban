/* ===== OMODA | JAECOO Seremban · page logic (no need to edit; settings are in data.js) ===== */
const $ = id => document.getElementById(id);
const rm = n => "RM " + Math.round(n).toLocaleString("en-MY");
const rm2 = n => "RM " + n.toLocaleString("en-MY", {minimumFractionDigits:2, maximumFractionDigits:2});
const wa = msg => `https://wa.me/${AGENT.phone}?text=${encodeURIComponent(msg)}`;
const monthly = p => p * (1 - EST.down) * (1 + EST.rate / 100 * EST.years) / (EST.years * 12);
const WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.5-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.8-.9-3.2-2.4-3.9-3.4-.2-.3 0-.5.1-.6l.7-1c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>';
const full = m => `${m.brand} ${m.name}`;
const priceTxt = p => p ? rm(p) : "Ask for price";

/* WhatsApp icons and links */
document.querySelectorAll(".wa-ic").forEach(e => e.innerHTML = WA_SVG);
document.querySelectorAll(".phl").forEach(e => e.textContent = AGENT.phoneLabel);
const hello = wa(`Hi ${AGENT.name}, I'm interested in an OMODA / JAECOO car. Can you share the latest price list and promotion?`);
["heroWa", "ctWa", "floatWa"].forEach(id => $(id).href = hello);
$("ctTel").href = "tel:+" + AGENT.phone;
$("yr").textContent = new Date().getFullYear();
$("stModels").textContent = MODELS.length;

/* hero picture (images/hero.jpg) if it exists */
const hb = new Image();
hb.onload = () => { $("heroBg").style.backgroundImage = "url(images/hero.jpg)"; $("heroBg").classList.add("has"); };
hb.src = "images/hero.jpg";

/* picture with text fallback */
function pic(file, alt, label){
  const i = document.createElement("img");
  i.src = "images/" + file; i.alt = alt; i.loading = "lazy";
  i.onerror = () => i.replaceWith(Object.assign(document.createElement("div"), {className:"ph", textContent:label}));
  return i;
}

/* ===== model tabs and cards ===== */
const FILTERS = [["All", () => true], ["JAECOO", m => m.brand === "JAECOO"], ["OMODA", m => m.brand === "OMODA"], ["EV & PHEV", m => m.type !== "SUV"]];
FILTERS.forEach(([label, fn], i) => {
  const b = document.createElement("button");
  b.className = "tab" + (i ? "" : " on");
  b.innerHTML = `${label}<span>${MODELS.filter(fn).length}</span>`;
  b.onclick = () => { $("tabs").querySelectorAll(".tab").forEach(x => x.classList.remove("on")); b.classList.add("on"); render(fn); };
  $("tabs").append(b);
});

function render(fn){
  $("grid").innerHTML = "";
  MODELS.filter(fn).forEach(m => {
    const el = document.createElement("article"); el.className = "card";
    el.innerHTML = `${m.tag ? `<span class="badge">${m.tag}</span>` : ""}
      <div class="pic"></div>
      ${m.colours ? `<div class="sw" role="radiogroup" aria-label="Colour">${m.colours.map(([n, , hex], i) => `<button class="dot${i ? "" : " on"}" style="--c:${hex}" data-i="${i}" role="radio" aria-checked="${!i}" aria-label="${n}" title="${n}"></button>`).join("")}<span class="cname">${m.colours[0][0]}</span></div>` : ""}
      <p class="brand">${m.brand}</p><h3>${m.name}</h3>
      <div class="chips">${m.variants.map((v, i) => `<button class="chip${i ? "" : " on"}" data-i="${i}">${v[0]}</button>`).join("")}</div>
      <div class="price"></div>
      <div class="mo"></div>
      <ul class="specs">${m.specs.map(s => `<li>${s}</li>`).join("")}</ul>
      <div class="acts"><a class="wa-btn" target="_blank" rel="noopener" aria-label="WhatsApp about ${full(m)}">${WA_SVG}</a>
      <button class="btn td" data-test-drive>Book a test drive</button></div>`;
    const img0 = m.colours ? "colours/" + m.colours[0][1] : m.img;
    el.querySelector(".pic").append(pic(img0, `${full(m)}${m.colours ? " in " + m.colours[0][0] : ""}`, full(m).toUpperCase()));
    let cur = 0, col = 0;
    const show = (v = cur) => {
      cur = v;
      const [t, p] = m.variants[v];
      const c = m.colours ? ` in ${m.colours[col][0]}` : "";
      el.querySelector(".price").textContent = priceTxt(p);
      el.querySelector(".mo").innerHTML = p ? `Est. <b>${rm(monthly(p))}</b> / month*` : "&nbsp;";
      el.querySelector(".wa-btn").href = wa(`Hi ${AGENT.name}, I'm interested in the ${full(m)} ${t}${c}${p ? ` (${rm(p)})` : ""}. Can you share more details and the latest promotion?`);
      el.querySelector(".td").dataset.car = `${full(m)} ${t}`;
    };
    el.querySelectorAll(".chip").forEach(c => c.onclick = () => {
      el.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on"); show(+c.dataset.i);
    });
    if (m.colours) {
      m.colours.forEach(([, f]) => { new Image().src = "images/colours/" + f; });  /* preload so switching is instant */
      el.querySelectorAll(".dot").forEach(d => d.onclick = () => {
        col = +d.dataset.i;
        el.querySelectorAll(".dot").forEach(x => { x.classList.toggle("on", x === d); x.setAttribute("aria-checked", x === d); });
        el.querySelector(".cname").textContent = m.colours[col][0];
        const im = el.querySelector(".pic img");
        if (im) { im.src = "images/colours/" + m.colours[col][1]; im.alt = `${full(m)} in ${m.colours[col][0]}`; }
        show();
      });
    }
    show(0);
    $("grid").append(el);
  });
}
render(() => true);

/* ===== loan calculator ===== */
const OPTS = MODELS.flatMap(m => m.variants.filter(v => v[1]).map(([t, p]) => ({label:`${full(m)} ${t}`, price:p})));
OPTS.forEach((o, i) => $("cModel").add(new Option(`${o.label} (${rm(o.price)})`, i)));
[["cAmt","cAmtN"],["cRate","cRateN"],["cYrs","cYrsN"]].forEach(([r, n]) => {
  $(r).oninput = () => { $(n).value = $(r).value; calc(); };
  $(n).oninput = () => { $(r).value = $(n).value; calc(); };
});
$("cModel").onchange = () => {
  const o = OPTS[$("cModel").value];
  if (o) $("cAmt").value = $("cAmtN").value = Math.round(o.price * (1 - EST.down) / 100) * 100;
  calc();
};
function calc(){
  const o = OPTS[$("cModel").value];
  const loan = +$("cAmtN").value || 0, r = +$("cRateN").value || 0, y = Math.min(9, Math.max(1, +$("cYrsN").value || 1));
  const int = loan * r / 100 * y, tot = loan + int;
  $("cOut").textContent = (tot / (y * 12)).toLocaleString("en-MY", {minimumFractionDigits:2, maximumFractionDigits:2});
  $("rCar").textContent = o ? o.label : "Not selected";
  $("rPrice").textContent = o ? rm(o.price) : "-";
  $("rLoan").textContent = rm2(loan);
  $("rInt").textContent = rm2(int);
  $("rTot").textContent = rm2(tot);
}
$("cWa").onclick = () => open(wa(`Hi ${AGENT.name}, I used the loan calculator.\nCar: ${$("rCar").textContent}\nLoan amount: ${$("rLoan").textContent}\nInterest: ${$("cRateN").value}% for ${$("cYrsN").value} years\nEstimated monthly: RM ${$("cOut").textContent}\nCan you check my eligibility?`), "_blank");
calc();

/* ===== FAQ ===== */
FAQ.forEach(([q, a]) => $("faqList").insertAdjacentHTML("beforeend", `<details class="qa"><summary>${q}</summary><p>${a}</p></details>`));

/* ===== test drive form ===== */
MODELS.forEach(m => m.variants.forEach(([t]) => $("fCar").add(new Option(`${full(m)} ${t}`))));
$("fCar").add(new Option("Not sure yet"));
const Form = {
  open(car){
    if (car) $("fCar").value = car;
    $("modal").classList.add("open"); $("modal").setAttribute("aria-hidden", "false");
    setTimeout(() => $("fName").focus(), 50);
  },
  close(){ $("modal").classList.remove("open"); $("modal").setAttribute("aria-hidden", "true"); },
};
$("fOk").onchange = () => $("fSend").disabled = !$("fOk").checked;
$("fSend").onclick = () => {
  const lines = [`Hi ${AGENT.name}, I'd like to book a test drive.`, `Name: ${$("fName").value.trim() || "-"}`, `Model: ${$("fCar").value}`];
  if ($("fWhen").value.trim()) lines.push(`Preferred time: ${$("fWhen").value.trim()}`);
  if ($("fMsg").value.trim()) lines.push(`Message: ${$("fMsg").value.trim()}`);
  open(wa(lines.join("\n")), "_blank");
  Form.close();
};
$("modal").onclick = e => { if (e.target === $("modal")) Form.close(); };
addEventListener("keydown", e => { if (e.key === "Escape") Form.close(); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-test-drive]");
  if (!b) return;
  e.preventDefault();
  Form.open(b.dataset.car);
});

/* close mobile menu after tapping a link */
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => $("menu").classList.remove("open")));
