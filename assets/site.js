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
  // panels sit side by side. On a phone the script shows one at a time with a
  // switch: it starts on Today and turns to With Sarovan once the picture is
  // on screen. For visitors who asked for less motion it starts on With Sarovan.
  const diagram = document.querySelector(".diagram");
  if (diagram) {
    const flipButtons = diagram.querySelectorAll(".flip button");
    let flipTimer = null;
    let flipWatch = null;
    const showPanel = (which) => {
      diagram.classList.toggle("on-today", which === "today");
      diagram.classList.toggle("on-with", which === "with");
      flipButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.show === which)));
    };
    flipButtons.forEach((b) => b.addEventListener("click", () => {
      if (flipTimer) { clearTimeout(flipTimer); flipTimer = null; }
      if (flipWatch) { flipWatch.disconnect(); flipWatch = null; }
      showPanel(b.dataset.show);
    }));
    diagram.classList.add("js-switch");
    const lessMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lessMotion || !("IntersectionObserver" in window)) {
      showPanel("with");
    } else {
      showPanel("today");
      flipWatch = new IntersectionObserver((entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          flipWatch.disconnect(); flipWatch = null;
          flipTimer = setTimeout(() => showPanel("with"), 1800);
        }
      }, { threshold: 0.35 });
      flipWatch.observe(diagram.querySelector(".compare"));
    }
  }
}
