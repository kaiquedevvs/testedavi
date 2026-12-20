(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1121px)").addEventListener("change", event => {
    if (event.matches) closeMenu();
  });
  const progress = document.querySelector(".progress");
  let scheduled = false;
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + "%";
    scheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section .eyebrow, .timeline, .steps, .benefit-grid, .solar-figure").forEach(el => observer.observe(el));
  }
  const timeline = document.querySelector(".timeline");
  const milestones = [...timeline.querySelectorAll("article")];
  const timelineControls = document.createElement("div");
  timelineControls.className = "timeline-controls";
  timelineControls.setAttribute("aria-label", "Explorar a trajetória");
  milestones.forEach((milestone, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = milestone.querySelector("strong").textContent;
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      timelineControls.querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      milestones.forEach(item => item.classList.remove("selected"));
      milestone.classList.add("selected");
    });
    timelineControls.append(button);
  });
  milestones[0].classList.add("selected");
  timeline.before(timelineControls);
  const form = document.querySelector("#calculator-form");
  const bill = document.querySelector("#bill");
  const rate = document.querySelector("#rate");
  const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function calculate() {
    const valid = bill.validity.valid && rate.validity.valid && bill.value !== "" && rate.value !== "";
    const monthly = valid ? Number(bill.value) * Number(rate.value) / 100 : 0;
    document.querySelector("#monthly").textContent = valid ? currency.format(monthly) : "—";
    document.querySelector("#yearly").textContent = valid ? currency.format(monthly * 12) : "—";
    document.querySelector("#bar-fill").style.width = (valid ? Number(rate.value) : 0) + "%";
  }
  form.addEventListener("input", calculate);
  form.addEventListener("submit", event => { event.preventDefault(); calculate(); });
  calculate();
  const dialog = document.querySelector("#contact-dialog");
  const config = window.SITE_CONFIG || {};
  const phone = String(config.whatsapp || "").replace(/\D/g, "");
  let opener = null;
  document.querySelectorAll("[data-contact]").forEach(button => button.addEventListener("click", () => {
    opener = button;
    if (/^55[1-9]\d9\d{8}$/.test(phone)) {
      const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(config.message || "");
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else window.location.href = "https://green.igreenenergy.com.br/?id=34685";
  }));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (opener) opener.focus(); });
})();
