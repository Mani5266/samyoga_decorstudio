function track(eventName, params = {}) {
  const payload = { page: window.location.pathname, ...params };
  if (typeof window.gtag === "function") window.gtag("event", eventName, payload);
  if (typeof window.fbq === "function") {
    if (eventName === "whatsapp_click") window.fbq("trackCustom", "WhatsAppClick", payload);
    else if (eventName === "form_submit") window.fbq("track", "Lead", payload);
    else window.fbq("trackCustom", eventName, payload);
  }
}

function placement(el) {
  return el.getAttribute("data-placement") || "other";
}

function service(el) {
  return el.getAttribute("data-service") || "general";
}

function eventTypeForService(serviceName) {
  const value = (serviceName || "").toLowerCase();
  if (value.includes("wedding")) return "Wedding";
  if (value.includes("mangala")) return "Mangala Snanam";
  if (value.includes("haldi")) return "Haldi";
  if (value.includes("pellikoduku") || value.includes("pellikuthuru")) return "Pellikoduku";
  if (value.includes("sangeet")) return "Sangeet";
  if (value.includes("half-saree")) return "Half-Saree";
  if (value.includes("birthday") || value.includes("party")) return "Birthday";
  if (value.includes("home-function")) return "Other";
  return null;
}

function sourceSetup(el) {
  return el.getAttribute("data-source-setup") || "";
}

function scrollToQuote(setup = "") {
  const quoteForm = document.querySelector("#quote");
  if (!quoteForm) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  quoteForm.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  const venue = quoteForm.querySelector("#venue");
  if (setup && venue && !venue.value) venue.value = `Inspired by ${setup}`;
  quoteForm.querySelector("#name")?.focus({ preventScroll: true });
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const whatsapp = target.closest("a[data-whatsapp], a[href*='wa.me']");
  if (whatsapp) {
    track("whatsapp_click", { placement: placement(whatsapp), service: service(whatsapp) });
    if (whatsapp.hasAttribute("data-lead-magnet")) track("lead_magnet", { page: window.location.pathname });

    event.preventDefault();
    const setup = sourceSetup(whatsapp);
    if (document.querySelector("#quote")) {
      scrollToQuote(setup);
    } else {
      const url = new URL("/book-your-date/", window.location.origin);
      const eventType = eventTypeForService(service(whatsapp));
      if (eventType) url.searchParams.set("event", eventType);
      if (setup) url.searchParams.set("setup", setup);
      window.location.assign(url.toString());
    }
  }

  document.querySelectorAll("details.services-dropdown").forEach((details) => {
    if (details.open && !details.contains(target)) details.open = false;
  });

  const call = target.closest("a[data-call], a[href^='tel:']");
  if (call) track("call_click", { placement: placement(call), page: window.location.pathname });
});

function setError(name, message) {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message;
}

function selectedValue(form, name) {
  const selected = form.querySelector(`input[name="${name}"]:checked`);
  return selected ? selected.value : "";
}

function validateForm(form) {
  let valid = true;
  const name = form.querySelector("#name");
  const whatsapp = form.querySelector("#whatsapp_number");
  const eventType = selectedValue(form, "event_type");
  const city = selectedValue(form, "city");
  const eventDate = form.querySelector("#event_date");
  const notFixed = form.querySelector("#not_fixed_yet");
  const formError = form.querySelector("[data-form-error]");

  if (formError) formError.textContent = "";
  setError("whatsapp_number", "");

  if (!name || !name.value.trim()) {
    valid = false;
    if (formError) formError.textContent = "Please enter your name.";
  }

  if (!whatsapp || !/^[6-9]\d{9}$/.test(whatsapp.value.trim())) {
    valid = false;
    setError("whatsapp_number", "Please enter your 10-digit WhatsApp number.");
    if (formError && !formError.textContent) formError.textContent = "Please check your WhatsApp number.";
  }

  if (!eventType) {
    valid = false;
    if (formError) formError.textContent = formError.textContent || "Please choose your event type.";
  }

  if (!city) {
    valid = false;
    if (formError) formError.textContent = formError.textContent || "Please choose Hyderabad, Karimnagar or Other.";
  }

  if (eventDate && !eventDate.value && !(notFixed && notFixed.checked)) {
    valid = false;
    setError("event_date", "Please choose your event date or select not fixed yet.");
    if (formError) formError.textContent = formError.textContent || "Please choose your event date or select not fixed yet.";
  } else {
    setError("event_date", "");
  }

  return valid;
}

function formatDate(value) {
  if (!value) return "not fixed yet";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function buildWhatsAppMessage(form) {
  const name = form.querySelector("#name").value.trim();
  const whatsapp = form.querySelector("#whatsapp_number").value.trim();
  const eventType = selectedValue(form, "event_type") || "event";
  const city = selectedValue(form, "city") || "[city/venue]";
  const venue = form.querySelector("#venue")?.value.trim() || "";
  const eventDateInput = form.querySelector("#event_date");
  const notFixed = form.querySelector("#not_fixed_yet");
  const date = notFixed?.checked || !eventDateInput?.value ? "not fixed yet" : formatDate(eventDateInput.value);
  const cityVenue = venue ? `${city} - ${venue}` : city;
  return `Hi Samyoga, I am ${name}. My WhatsApp number is ${whatsapp}. I need ${eventType} decor in ${cityVenue} on ${date}. Please share price. I can send a photo of my venue or room in this chat.`;
}

function waUrl(message) {
  const phone = document.querySelector('meta[name="samyoga-whatsapp-number"]')?.content || "";
  const base = phone ? `https://wa.me/${phone.replace(/\D/g, "")}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

const quoteForm = document.querySelector("#quote");
if (quoteForm) {
  const eventDate = quoteForm.querySelector("#event_date");
  const notFixed = quoteForm.querySelector("#not_fixed_yet");
  if (eventDate && notFixed) {
    notFixed.addEventListener("change", () => {
      eventDate.disabled = notFixed.checked;
      if (notFixed.checked) eventDate.value = "";
    });
  }

  const params = new URLSearchParams(window.location.search);
  const eventParam = params.get("event") || params.get("event_type");
  if (eventParam) {
    const matching = Array.from(quoteForm.querySelectorAll('input[name="event_type"]')).find(
      (input) => input.value.toLowerCase() === eventParam.toLowerCase()
    );
    if (matching) matching.checked = true;
  }

  const setupParam = params.get("setup");
  if (setupParam) {
    const venue = quoteForm.querySelector("#venue");
    if (venue && !venue.value) venue.value = `Inspired by ${setupParam}`;
  }

  const cityParam = params.get("city");
  if (cityParam) {
    const matchingCity = Array.from(quoteForm.querySelectorAll('input[name="city"]')).find(
      (input) => input.value.toLowerCase() === cityParam.toLowerCase()
    );
    if (matchingCity) matchingCity.checked = true;
  }

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (quoteForm.querySelector("#company_website")?.value) return;
    if (!validateForm(quoteForm)) return;

    const eventType = selectedValue(quoteForm, "event_type");
    const city = selectedValue(quoteForm, "city");
    const dateValue = eventDate?.value || "";
    const datePresent = Boolean(dateValue) && !notFixed?.checked;

    track("form_submit", {
      page: window.location.pathname,
      event_type: eventType,
      city,
      date_present: datePresent,
    });

    window.open(waUrl(buildWhatsAppMessage(quoteForm)), "_blank", "noopener");
  });
}

function applyGalleryFilter(filter, updateUrl = true) {
  const active = filter || "all";
  document.querySelectorAll(".filter-chips [data-filter]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.getAttribute("data-filter") === active ? "true" : "false");
  });

  document.querySelectorAll("[data-gallery-tile]").forEach((tile) => {
    const filters = (tile.getAttribute("data-filters") || "").split(/\s+/).filter(Boolean);
    const cta = tile.classList.contains("gallery-cta");
    const matches = active === "all" || filters.includes(active);
    tile.hidden = cta ? active !== "all" : !matches;
  });

  const hasVisiblePhoto = Array.from(document.querySelectorAll("[data-gallery-tile]:not(.gallery-cta)")).some((tile) => !tile.hidden);
  const filterEmpty = document.querySelector(".filter-empty");
  if (filterEmpty) filterEmpty.hidden = active === "all" || hasVisiblePhoto;

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (active === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", active);
    window.history.replaceState({}, "", url);
  }
}

document.querySelectorAll(".filter-chips [data-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.getAttribute("data-filter") || "all";
    applyGalleryFilter(filter);
    track("gallery_filter", { filter });
  });
});

if (document.querySelector("[data-gallery-tile]")) {
  const params = new URLSearchParams(window.location.search);
  applyGalleryFilter(params.get("f") || "all", false);
}

const lightbox = document.querySelector("#lightbox");
if (lightbox) {
  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const image = lightbox.querySelector("img");
      const caption = lightbox.querySelector("p");
      const whatsapp = lightbox.querySelector("[data-lightbox-whatsapp]");
      image.src = button.getAttribute("data-lightbox-src") || "";
      image.alt = button.getAttribute("data-lightbox-caption") || "";
      caption.textContent = button.getAttribute("data-lightbox-caption") || "";
      whatsapp.href = button.getAttribute("data-lightbox-wa") || waUrl("Hi Samyoga, I want decor for my event. Please share details and price.");
      whatsapp.setAttribute("data-service", button.getAttribute("data-service") || "gallery");
      whatsapp.setAttribute("data-source-setup", button.getAttribute("data-source-setup") || "");
      lightbox.showModal();
    });
  });

  lightbox.querySelector("[data-lightbox-close]")?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
  const revealables = document.querySelectorAll(
    ".section, .final-cta, .service-card, .story-card, .gallery-tile, .price-tier"
  );
  revealables.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 0.07}s`);
  });

  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  revealables.forEach((el) => observer.observe(el));
}

const mobileMenu = document.querySelector(".mobile-menu");
if (mobileMenu instanceof HTMLDetailsElement) {
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.open = false;
    });
  });
}

const homeTitle = document.querySelector("#home-title");
if (homeTitle && new URLSearchParams(window.location.search).get("utm_source") === "instagram") {
  homeTitle.textContent = "Meeru cheppandi, memu decorate chestam - your date, our decor.";
}
