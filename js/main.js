const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const backToTop = document.querySelector(".back-to-top");
const modal = document.getElementById("vehicleModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("active"));
  const homeLink = document.querySelector('.nav-link[href="#home"]');
  if (window.scrollY < 500 && homeLink) homeLink.classList.add("active");
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

document.querySelectorAll(".category-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".category-pill").forEach((item) => item.classList.remove("active"));
    pill.classList.add("active");
    const category = pill.dataset.category;
    const categoryMap = {
      economy: "Toyota Corolla",
      luxury: "Mercedes-Benz E-Class",
      suvs: "Ford Explorer"
    };
    document.getElementById("selectCar").value = categoryMap[category];
  });
});

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const formatInputDate = (date) => date.toISOString().split("T")[0];
startDate.min = formatInputDate(today);
endDate.min = formatInputDate(tomorrow);

startDate.addEventListener("change", () => {
  if (!startDate.value) return;
  const nextDay = new Date(`${startDate.value}T00:00:00`);
  nextDay.setDate(nextDay.getDate() + 1);
  endDate.min = formatInputDate(nextDay);
  if (endDate.value && endDate.value <= startDate.value) endDate.value = "";
});

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const car = document.getElementById("selectCar").value;
  const pickupLocation = document.getElementById("pickupLocation").value;
  const start = startDate.value;
  const end = endDate.value;
  if (!car || !pickupLocation || !start || !end) {
    showMessage("Please complete all booking fields.", true);
    return;
  }
  if (new Date(end) <= new Date(start)) {
    showMessage("End date must be after the start date.", true);
    return;
  }
  showMessage(`Searching for ${car} in ${pickupLocation} from ${formatDate(start)} to ${formatDate(end)}.`, false);
  openModal(`${car} availability`, `Your search is ready for pickup in ${pickupLocation}, from ${formatDate(start)} to ${formatDate(end)}.`, "Continue Search");
});

function formatDate(value) {
  return new Intl.DateTimeFormat("en-BD", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T00:00:00`));
}

function showMessage(message, isError) {
  bookingMessage.textContent = message;
  bookingMessage.style.position = "absolute";
  bookingMessage.style.left = "18px";
  bookingMessage.style.bottom = "-30px";
  bookingMessage.style.width = "calc(100% - 36px)";
  bookingMessage.style.height = "auto";
  bookingMessage.style.color = isError ? "#b43b3b" : "#177a38";
  bookingMessage.style.fontSize = "10px";
}

document.querySelectorAll(".fleet-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".fleet-filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".vehicle-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

function openModal(title, description, actionLabel = "Book This Car") {
  modalTitle.textContent = title;
  modalDescription.textContent = description;
  document.getElementById("modalBook").textContent = actionLabel;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.detail, "This vehicle is professionally inspected, insured, and includes 24/7 EzRent customer support. Passenger capacity and features vary by model.");
  });
});

document.querySelectorAll("[data-book]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("selectCar").value = button.dataset.book;
    openModal(button.dataset.book, "Your selected vehicle is ready for booking. Choose your dates and continue with EzRent.", "Confirm Booking");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

document.getElementById("modalBook").addEventListener("click", () => {
  closeModal();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterEmail.validity.valid) {
    newsletterMessage.textContent = "Please enter a valid email address.";
    return;
  }
  newsletterMessage.textContent = "Thank you. You are subscribed.";
  newsletterEmail.value = "";
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
document.getElementById("year").textContent = new Date().getFullYear();
