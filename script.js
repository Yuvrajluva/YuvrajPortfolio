const WHATSAPP_NUMBER  = "919950543576"; // country code + number, no "+" or spaces
const SCROLL_THRESHOLD = 60;             // px scrolled before the navbar gets a shadow

const navbar  = document.getElementById("mainNav");
const backBtn = document.getElementById("backToTop");

/* ── NAVBAR SHADOW + BACK-TO-TOP BUTTON ──────────────────── */
function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > SCROLL_THRESHOLD);
  backBtn.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── CLOSE MOBILE MENU WHEN A LINK IS TAPPED ─────────────── */
const menu = document.getElementById("navbarNav");
document.querySelectorAll("#navbarNav a").forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

/* ── HIGHLIGHT THE NAV LINK OF THE SECTION ON SCREEN ─────── */
const navLinks = document.querySelectorAll(".nav-pill");
const sections = [...navLinks]
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActive() {
  // the last section whose top has passed the line just under the navbar
  const line = window.scrollY + 140;
  let current = sections[0];
  sections.forEach((s) => {
    if (s.offsetTop <= line) current = s;
  });
  // at the very bottom of the page, highlight Contact
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current.id)
  );
}
window.addEventListener("scroll", setActive, { passive: true });
window.addEventListener("resize", setActive);
setActive();

/* ── WHATSAPP FORM SUBMIT ────────────────────────────────── */
function submitWhatsApp(e) {
  e.preventDefault();

  const form = document.getElementById("contactForm");
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    form.querySelector(":invalid").focus();
    return;
  }

  const name       = document.getElementById("fname").value.trim();
  const phone      = document.getElementById("fphone").value.trim();
  const profession = document.getElementById("profession-select").value.trim();
  const message    = document.getElementById("fmessage").value.trim();

  const text = [
    "*New Enquiry — Hello Yuvraj,*",
    "",
    `*Name:* ${name}`,
    `*Phone:* ${phone}`,
    `*Profession:* ${profession}`,
    `*Message:* ${message}`,
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");

  form.reset();
  form.classList.remove("was-validated");
}
