const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const heroGlow = document.querySelector(".hero-glow");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".site-nav a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

nav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
});

document.addEventListener("pointermove", (event) => {
  if (!heroGlow) return;
  heroGlow.style.setProperty("--x", `${event.clientX}px`);
  heroGlow.style.setProperty("--y", `${event.clientY}px`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 5, 4) * 70}ms`;
  revealObserver.observe(element);
});

const counters = document.querySelectorAll("[data-count-to]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const to = Number(element.dataset.countTo);
      const from = Number(element.dataset.countFrom || 0);
      const decimals = Number(element.dataset.decimals || 0);
      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = from + (to - from) * eased;
        if (element.dataset.countFrom) {
          element.textContent = `${Math.round(from)}-${Math.round(value)}`;
        } else {
          element.textContent = value.toFixed(decimals);
        }
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(element);
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.tab;
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.classList.toggle("active", tab === button);
      tab.setAttribute("aria-selected", String(tab === button));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });
  });
});

const demoModal = document.querySelector("#demo-modal");
const successModal = document.querySelector("#success-modal");

document.querySelector("[data-open-demo]")?.addEventListener("click", () => {
  if (typeof demoModal.showModal === "function") {
    demoModal.showModal();
  }
});

document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const form = document.querySelector("#diagnosis-form");
const errorBox = form?.querySelector(".form-error");

const validators = {
  company: (value) => value.trim().length >= 2 || "请填写企业名称。",
  contact: (value) => value.trim().length >= 2 || "请填写联系人。",
  phone: (value) => /^1[3-9]\d[-\d\s]{8,13}$/.test(value.trim()) || "请填写有效联系电话。",
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || "请填写有效企业邮箱。",
  industry: (value) => value.trim().length > 0 || "请选择所属行业。",
  area: (value) => Number(value) > 0 || "洁净室面积需要大于0。",
  cost: (value) => Number(value) > 0 || "年能耗费用需要大于0。",
  message: (value) => value.trim().length >= 6 || "请用至少6个字描述需求。"
};

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const firstError = Object.entries(validators)
    .map(([name, validate]) => validate(String(formData.get(name) || "")))
    .find((result) => result !== true);

  if (firstError) {
    errorBox.textContent = firstError;
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "提交中...";
  errorBox.textContent = "";

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = "提交预约";
    form.reset();
    if (typeof successModal.showModal === "function") {
      successModal.showModal();
    }
  }, 700);
});
