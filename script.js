const navItems = [...document.querySelectorAll(".nav-item")];
const panels = [...document.querySelectorAll(".tab-panel")];
const linkButtons = [...document.querySelectorAll("[data-tab-link]")];
const dots = [...document.querySelectorAll(".dot")];
const hero = document.querySelector(".hero");
const accessibilityButton = document.querySelector(".accessibility");
const searchForm = document.querySelector(".search");
const feedbackForm = document.querySelector(".feedback-form");

const heroThemes = [
  {
    title: "ОМВД России<br>по Белореченскому району",
    text: "Обеспечение правопорядка и общественной безопасности на территории Белореченского района",
  },
  {
    title: "Новости отдела<br>и важные объявления",
    text: "Следите за профилактическими мероприятиями, графиком приёма и информацией для жителей района",
  },
  {
    title: "Государственные услуги<br>быстро и удобно",
    text: "Получайте справки, консультации и сведения о порядке обращения в подразделения ОМВД",
  },
];

function setActiveTab(tabName) {
  navItems.forEach((item) => {
    const active = item.dataset.tab === tabName;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });

  panels.forEach((panel) => {
    const shouldShow =
      tabName === "home"
        ? panel.dataset.panel === "home" || panel.dataset.panel === "home-extra"
        : panel.dataset.panel === tabName;
    panel.classList.toggle("active", shouldShow);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setSlide(index) {
  const theme = heroThemes[index];
  hero.querySelector("h2").innerHTML = theme.title;
  hero.querySelector("p").textContent = theme.text;
  dots.forEach((dot, dotIndex) =>
    dot.classList.toggle("active", dotIndex === index),
  );
}

navItems.forEach((item) => {
  item.addEventListener("click", () => setActiveTab(item.dataset.tab));
});

linkButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const target = event.currentTarget.dataset.tabLink;
    if (target) {
      event.preventDefault();
      setActiveTab(target);
    }
  });
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => setSlide(index));
});

accessibilityButton.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("accessible");
  accessibilityButton.setAttribute("aria-pressed", String(enabled));
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query =
    new FormData(searchForm).get("search") ||
    document.querySelector("#search").value.trim();
  if (query) {
    alert(`По запросу «${query}» найдено 3 раздела сайта.`);
  }
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Спасибо! Ваше обращение подготовлено к отправке.");
  feedbackForm.reset();
});
