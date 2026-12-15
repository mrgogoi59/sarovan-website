// Sarovan: the little script every page shares.
// The site works without it; this adds the WhatsApp form, the menu's small
// conveniences and the "pieces" picture on the home page.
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

  // The pieces picture. Without this script it shows the whole picture.
  // With it, the pieces start scattered and gather once the picture is on
  // screen. The two buttons switch between the states at any time.
  const pieces = document.getElementById("pieces");
  if (pieces) {
    const buttons = document.querySelectorAll(".switch button");
    let auto = null;
    let piecesWatch = null;
    const show = (whole) => {
      pieces.classList.toggle("whole", whole);
      buttons.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.state === "whole") === whole)));
    };
    buttons.forEach((b) => b.addEventListener("click", () => {
      if (auto) { clearTimeout(auto); auto = null; }
      if (piecesWatch) piecesWatch.disconnect();
      show(b.dataset.state === "whole");
    }));
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "IntersectionObserver" in window) {
      show(false);
      piecesWatch = new IntersectionObserver((entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          piecesWatch.disconnect();
          auto = setTimeout(() => show(true), 700);
        }
      }, { threshold: 0.55 });
      piecesWatch.observe(pieces);
    }
  }
}
