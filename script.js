const WHATSAPP_NUMBER  = "9950543576"; // Change to your number (no + or spaces)
const SCROLL_THRESHOLD = 60;            // px scrolled before navbar solidifies

window.addEventListener("scroll", () => {
  if (window.scrollY > SCROLL_THRESHOLD) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Show / hide back-to-top button
  const btn = document.getElementById("backToTop");
  if (btn) {
    btn.classList.toggle("visible", window.scrollY > 500);
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ── WHATSAPP FORM SUBMIT ────────────────────────────────── */
function submitWhatsApp(e) {
  e.preventDefault();

  const name    = document.getElementById("fname").value.trim()    || "—";
  const phone   = document.getElementById("fphone").value.trim()   || "—";
  const course  = document.getElementById("profession-select").value.trim()  || "—";
  const message = document.getElementById("fmessage").value.trim() || "—";

  const text = [
    "*New Enquiry — Hello Yuvraj,*",
    "",
    `*Name:* ${name}`,
    `*Phone:* ${phone}`,
    `*Profession :* ${course}`,
    `*Message:* ${message}`,
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}