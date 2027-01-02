const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Open navigation");
    });
});

const hero = document.querySelector(".hero");
const heroImages = Array.from(document.querySelectorAll(".hero-image"));
const heroDots = Array.from(document.querySelectorAll(".hero-pagination-dot"));
const heroCounter = document.querySelector(".hero-counter");
const heroRotationButton = document.querySelector("[data-hero-rotation]");

const heroSlides = [
    {
        location: "The Great Wall · Northern China",
        source: "Unsplash",
        sourceUrl: "https://unsplash.com/",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license"
    },
    {
        location: "Forbidden City · Beijing",
        source: "Unsplash",
        sourceUrl: "https://unsplash.com/",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license"
    },
    {
        location: "Huangshan · Anhui",
        source: "Chi King / Wikimedia Commons",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Huangshan_pic_4.jpg",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    {
        location: "Hongya Cave · Chongqing",
        source: "Jonashtand / Wikimedia Commons",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
];

if (
    hero
    && heroRotationButton
    && heroImages.length === heroSlides.length
    && heroDots.length === heroSlides.length
) {
    const heroLocation = hero.querySelector(".hero-location-text");
    const sourceLink = hero.querySelector(".hero-photo-source");
    const licenseLink = hero.querySelector(".hero-photo-license");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeSlide = 0;
    let rotationTimer = null;
    let manuallyPaused = reducedMotion.matches;
    let pointerInside = false;
    let focusWithin = false;
    let pageHidden = document.hidden;

    const showHeroSlide = (index) => {
        activeSlide = (index + heroSlides.length) % heroSlides.length;
        const slide = heroSlides[activeSlide];

        heroImages.forEach((image, imageIndex) => {
            const isActive = imageIndex === activeSlide;
            image.classList.toggle("is-active", isActive);
            image.setAttribute("aria-hidden", String(!isActive));
        });
        heroDots.forEach((dot, dotIndex) => {
            dot.setAttribute("aria-pressed", String(dotIndex === activeSlide));
        });

        heroLocation.textContent = slide.location;
        sourceLink.href = slide.sourceUrl;
        sourceLink.textContent = slide.source;
        licenseLink.href = slide.licenseUrl;
        licenseLink.textContent = slide.license;
        heroCounter.setAttribute("aria-label", `Slide ${activeSlide + 1} of ${heroSlides.length}`);
        heroCounter.querySelector("strong").textContent = String(activeSlide + 1).padStart(2, "0");
    };

    const updateRotation = () => {
        window.clearInterval(rotationTimer);
        rotationTimer = null;
        const isPaused = manuallyPaused || pointerInside || focusWithin || pageHidden;

        heroRotationButton.setAttribute(
            "aria-label",
            isPaused ? "Resume automatic slide rotation" : "Pause automatic slide rotation"
        );
        heroRotationButton.textContent = isPaused ? "▶" : "Ⅱ";
        heroCounter.setAttribute("aria-live", isPaused ? "polite" : "off");

        if (!isPaused) {
            rotationTimer = window.setInterval(() => {
                showHeroSlide(activeSlide + 1);
            }, 5000);
        }
    };

    hero.querySelector("[data-hero-previous]").addEventListener("click", () => {
        showHeroSlide(activeSlide - 1);
    });
    hero.querySelector("[data-hero-next]").addEventListener("click", () => {
        showHeroSlide(activeSlide + 1);
    });
    heroDots.forEach((dot, index) => {
        dot.addEventListener("click", () => showHeroSlide(index));
    });
    heroRotationButton.addEventListener("click", () => {
        manuallyPaused = !manuallyPaused;
        updateRotation();
    });
    hero.addEventListener("pointerenter", () => {
        pointerInside = true;
        updateRotation();
    });
    hero.addEventListener("pointerleave", () => {
        pointerInside = false;
        updateRotation();
    });
    hero.addEventListener("focusin", () => {
        focusWithin = true;
        updateRotation();
    });
    hero.addEventListener("focusout", (event) => {
        if (!hero.contains(event.relatedTarget)) {
            focusWithin = false;
            updateRotation();
        }
    });
    document.addEventListener("visibilitychange", () => {
        pageHidden = document.hidden;
        updateRotation();
    });

    updateRotation();
}
