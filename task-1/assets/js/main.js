const menuToggle = document.querySelector(".site-header__toggle");
const primaryNavigation = document.getElementById("primary-navigation");
const mobileLayout = window.matchMedia("(max-width: 720px)");

if (menuToggle && primaryNavigation) {
  const setMenuExpanded = (expanded) => {
    menuToggle.setAttribute("aria-expanded", String(expanded));
    primaryNavigation.hidden = !expanded;
  };

  const syncNavigation = () => {
    if (mobileLayout.matches) {
      menuToggle.hidden = false;
      if (primaryNavigation.contains(document.activeElement)) {
        menuToggle.focus();
      }
      setMenuExpanded(false);
      return;
    }

    primaryNavigation.hidden = false;
    if (document.activeElement === menuToggle) {
      primaryNavigation.focus();
    }
    menuToggle.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    setMenuExpanded(menuToggle.getAttribute("aria-expanded") === "false");
  });

  menuToggle.closest("header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches && !primaryNavigation.hidden) {
      event.preventDefault();
      setMenuExpanded(false);
      menuToggle.focus();
    }
  });

  mobileLayout.addEventListener("change", syncNavigation);
  syncNavigation();
}

function initHeroCarousel(element) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gap = Number.parseFloat(getComputedStyle(element).getPropertyValue("--carousel-gap"));
  const carousel = new Swiper(element, {
    slidesPerView: "auto",
    spaceBetween: gap,
    initialSlide: 1,
    slidesOffsetBefore: gap,
    slidesOffsetAfter: gap,
    speed: reducedMotion.matches ? 0 : 300,
    grabCursor: true,
    breakpoints: {
      721: { slidesOffsetBefore: 30.52 },
    },
  });

  reducedMotion.addEventListener("change", (event) => {
    carousel.params.speed = event.matches ? 0 : 300;
  });

  element.addEventListener("keydown", (event) => {
    if (event.target !== element) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      carousel.slideNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      carousel.slidePrev();
    }
  });
}

const heroCarousel = document.querySelector(".hero-carousel");
if (heroCarousel && typeof Swiper === "function") {
  initHeroCarousel(heroCarousel);
}

function initAppointmentCarousel(element) {
  const section = element.closest(".appointment");
  const previous = section.querySelector(".appointment__arrow--prev");
  const next = section.querySelector(".appointment__arrow--next");
  const current = section.querySelector(".appointment__current");
  const total = section.querySelector(".appointment__total");
  const firstSlide = element.querySelector(".swiper-slide");
  const gap = Number.parseFloat(getComputedStyle(element).getPropertyValue("--carousel-gap"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const formatCount = (count) => String(count).padStart(2, "0");

  const carousel = new Swiper(element, {
    slidesPerView: "auto",
    spaceBetween: gap,
    // Let each card, including the last one, reach the leading edge.
    slidesOffsetAfter: () => Math.max(0, element.clientWidth - firstSlide.offsetWidth),
    speed: reducedMotion.matches ? 0 : 300,
    grabCursor: true,
  });

  const updateControls = () => {
    const index = formatCount(carousel.activeIndex + 1);
    if (current.textContent !== index) {
      current.textContent = index;
    }

    const focused = document.activeElement;
    previous.disabled = carousel.isBeginning;
    next.disabled = carousel.isEnd;
    if (focused === previous && previous.disabled) {
      next.focus();
    } else if (focused === next && next.disabled) {
      previous.focus();
    }
  };

  total.textContent = formatCount(carousel.slides.length);
  carousel.on("slideChange resize", updateControls);
  updateControls();

  previous.addEventListener("click", () => carousel.slidePrev());
  next.addEventListener("click", () => carousel.slideNext());

  element.addEventListener("keydown", (event) => {
    if (event.target !== element) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      carousel.slideNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      carousel.slidePrev();
    }
  });

  reducedMotion.addEventListener("change", (event) => {
    carousel.params.speed = event.matches ? 0 : 300;
  });
}

const appointmentCarousel = document.querySelector(".appointment-carousel");
if (appointmentCarousel && typeof Swiper === "function") {
  initAppointmentCarousel(appointmentCarousel);
}
