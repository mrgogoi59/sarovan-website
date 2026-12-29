// Sarovan: the little script every page shares.
// The site works without it; this adds the WhatsApp form and closes the
// mobile menu neatly.
{
  // WhatsApp number: country code + number, digits only.
  const WHATSAPP_NUMBER = "918099880272";
  const waLink = (text) => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

  // Enquiry form on the home page. It sends nothing to us: it opens WhatsApp
  // with the message written out, and the visitor decides whether to send it.
  const form = document.getElementById("enquiry");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (id) => document.getElementById(id).value.trim();
      const name = val("f-name"), phone = val("f-phone"), city = val("f-city"), area = val("f-area"), time = val("f-time");
      const err = document.getElementById("f-error");
      if (!name) {
        err.textContent = "Enter your name so we know who to call.";
        document.getElementById("f-name").focus();
        return;
      }
      err.textContent = "";
      let msg = "Hi Sarovan, I'm " + name;
      if (city) msg += " from " + city;
      msg += ". My parents live in Guwahati";
      if (area) msg += " (" + area + ")";
      msg += ". I'd like a call about Sarovan for them.";
      if (phone) msg += " My number: " + phone + ".";
      if (time) msg += " Best time to call me: " + time + ".";
      const url = waLink(msg);
      const win = window.open(url, "_blank", "noopener");
      if (!win) window.location.href = url;
    });
  }

  // Mobile menu: close after a tap, and on Escape.
  document.querySelectorAll(".menu a").forEach((a) => {
    a.addEventListener("click", () => a.closest("details").removeAttribute("open"));
  });
  document.addEventListener("keydown", (e) => {
    const open = document.querySelector(".menu[open]");
    if (e.key === "Escape" && open) { open.removeAttribute("open"); open.querySelector("summary").focus(); }
  });

  // The Today / With Sarovan picture on the home page. On a computer both
  // panels sit side by side. On a phone the script shows one at a time: it
  // always opens on Today, and visitors tap With Sarovan (at the top, or the
  // button at the bottom of Today) to see it.
  const diagram = document.querySelector(".diagram");
  if (diagram) {
    const flipButtons = diagram.querySelectorAll(".flip button");
    const showPanel = (which) => {
      diagram.classList.toggle("on-today", which === "today");
      diagram.classList.toggle("on-with", which === "with");
      flipButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.show === which)));
    };
    flipButtons.forEach((b) => b.addEventListener("click", () => showPanel(b.dataset.show)));
    // The button at the bottom of Today: switch, then go back up to the top of the picture.
    const toWith = diagram.querySelector(".to-with");
    if (toWith) toWith.addEventListener("click", () => {
      showPanel("with");
      const lessMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      diagram.scrollIntoView({ behavior: lessMotion ? "auto" : "smooth", block: "start" });
    });
    diagram.classList.add("js-switch");
    showPanel("today");
  }

  // A link to a question (like /what-we-do/#night) opens that answer.
  const openFromHash = () => {
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const box = target && target.closest("details");
    if (box) box.open = true;
  };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  // The explainer video on the home page. It loads nothing until the visitor
  // presses play. Until then, Chrome ignores a click on the picture itself, so
  // a clear sheet over the picture starts the video on the first click or tap.
  // Once it plays, the sheet is gone and the player's own controls do the rest.
  const film = document.querySelector(".explainer video");
  if (film) {
    const veil = document.createElement("div");
    veil.className = "explainer-veil";
    veil.setAttribute("aria-hidden", "true");
    const lift = () => veil.remove();
    veil.addEventListener("click", () => {
      const started = film.play();
      if (started && started.catch) started.catch(lift);
    });
    film.addEventListener("play", lift, { once: true });
    film.parentNode.appendChild(veil);
  }
}
