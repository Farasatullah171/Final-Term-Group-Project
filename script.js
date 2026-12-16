// ---------- Elements ----------
const navbar = document.querySelector(".navbar");
const nav = document.getElementById("mainNav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = nav.querySelectorAll("a");
const sections = document.querySelectorAll("section[id]");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");

// ---------- Mobile menu ----------
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(!nav.classList.contains("open"));
});

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// ---------- Scroll effects ----------
function onScroll() {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  navbar.classList.toggle("scrolled", scrolled > 10);
  progressBar.style.width = (maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0) + "%";
  backToTop.classList.toggle("visible", scrolled > 500);

  // Active nav button
  let current = "home";
  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      current = section.id;
    }
  });
  if (maxScroll > 0 && scrolled >= maxScroll - 5) {
    current = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", onScroll);
window.addEventListener("resize", onScroll);
onScroll();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Scroll reveal animation ----------
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    let delay = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      item.style.animationDelay = delay + "s";
      item.classList.remove("hidden");
      item.classList.add("show");
      delay += 0.15;
      observer.unobserve(item);

      // Animation ke baad class hata dein taake hover effect theek chale
      item.addEventListener("animationend", function done(event) {
        if (event.target !== item) return;
        item.classList.remove("show");
        item.style.animationDelay = "";
        item.removeEventListener("animationend", done);
      });
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(function (item) {
    item.classList.add("hidden");
    observer.observe(item);
  });
}

// ---------- Admission form validation ----------
const form = document.getElementById("inquiryForm");
const successMessage = document.getElementById("successMessage");
const mobile = document.getElementById("mobile");
const description = document.getElementById("description");
const counter = document.getElementById("counter");

// Har field ke rules: khali string ka matlab koi error nahi
const fields = [
  {
    id: "fullName",
    errorId: "nameError",
    check: function (value) {
      if (value === "") return "Full name is required.";
      if (value.length < 3) return "Name must be at least 3 characters.";
      return "";
    }
  },
  {
    id: "email",
    errorId: "emailError",
    check: function (value) {
      if (value === "") return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
      return "";
    }
  },
  {
    id: "mobile",
    errorId: "mobileError",
    check: function (value) {
      if (value === "") return "Mobile number is required.";
      if (!/^03[0-9]{9}$/.test(value)) return "Enter a valid mobile number (e.g. 03001234567).";
      return "";
    }
  },
  {
    id: "program",
    errorId: "programError",
    check: function (value) {
      return value === "" ? "Please select an academic program." : "";
    }
  },
  {
    id: "description",
    errorId: "descError",
    check: function (value) {
      if (value === "") return "Inquiry description is required.";
      if (value.length < 10) return "Description must be at least 10 characters.";
      return "";
    }
  }
];

function validate(field) {
  const input = document.getElementById(field.id);
  const message = field.check(input.value.trim());

  document.getElementById(field.errorId).textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  return message === "";
}

// Mobile mein sirf numbers
mobile.addEventListener("input", function () {
  mobile.value = mobile.value.replace(/\D/g, "");
});

description.addEventListener("input", function () {
  counter.textContent = description.value.length + " / 300";
});

fields.forEach(function (field) {
  const input = document.getElementById(field.id);

  // Ghalti theek karte hi error hat jaye
  input.addEventListener("input", function () {
    successMessage.textContent = "";
    if (input.classList.contains("invalid")) validate(field);
  });

  input.addEventListener("blur", function () {
    if (input.value.trim() !== "") validate(field);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMessage.textContent = "";

  // map pehle tamam fields check karta hai, taake saare errors ek sath dikhein
  const results = fields.map(validate);

  if (results.includes(false)) {
    document.getElementById(fields[results.indexOf(false)].id).focus();
    return;
  }

  const name = document.getElementById("fullName").value.trim();
  successMessage.textContent =
    "Thank you, " + name + "! Your admission inquiry has been submitted successfully.";

  form.reset();
  counter.textContent = "0 / 300";
  fields.forEach(function (field) {
    document.getElementById(field.id).classList.remove("valid");
  });
});
