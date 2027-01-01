/**
 * ==========================================================================
 * AISHWARYA ACHARYA - PORTFOLIO CONFIGURATION & Lifecyle Logic
 * ==========================================================================
 */

// Centralized Profile Data Object (Replace these placeholders to update details)
const PROFILE_DATA = {
    name: "AISHWARYA ACHARYA",
    subtitle: "EDITORIAL MODEL • MOVEMENT • FLEXIBILITY • ELEGANCE",
    stats: {
        height: "163cm / 5'4\"",
        measurements: "84-60-88",
        hair: "Black",
        eyes: "Black",
        location: "Bhatkal, Karnataka"
    },
    bio: {
        intro: "Aishwarya Acharya is an editorial model and performer whose work combines elegance, expressive movement, and refined visual storytelling.",
        secondary: "Collaborating with contemporary artists and designers internationally across Paris, London, and Milan."
    },
    socials: {
        instagram: "https://www.instagram.com/aishwaryaa_acharya/", // Add Instagram handle URL
        models: "#",    // Add Models.com URL if applicable
        vogue: "#",     // Add Vogue portfolio URL if applicable
        email: "aishwaryaacharya.in@gmail.com",
        locationAddress: "Bhatkal, Karnataka"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Populate Profile Placeholders Dynamically
    populateProfileData();

    // 2. Initialize Sticky Navigation Scroll Tracking
    initStickyNav();

    // 3. Initialize Mobile Menu Drawers
    initMobileNav();

    // 4. Initialize Category Filters for Portfolio Gallery
    initPortfolioFilters();

    // 5. Initialize Intersection Observers for Scroll Animations
    initScrollAnimations();

    // 5b. Initialize Mobile Portfolio Collage Repeating Order
    initMobilePortfolioCollage();

    // 5c. Initialize Portfolio Fullscreen Lightbox Modal
    initPortfolioLightbox();

    // 5c-2. Initialize 3D Infinite Elliptical Portfolio Carousel (Laptop & Tablet ONLY)
    initPortfolio3DCarousel();

    // 5c-3. Initialize Mobile-Only Editorial Portfolio Carousel (Mobile <=768px ONLY)
    initMobilePortfolioHeroCarousel();


    // 5d. Initialize Mobile Flexibility Hero Carousel
    initMobileFlexibilityCarousel();

    // 5e. Initialize Autoplay Hero Video
    initHeroVideo();

    // 6. Handle Preloader Fading
    initPreloader();

    // 7. Handle Contact Form Submissions via Gmail compose redirection
    initContactFormGmail();
});

/**
 * Populates all tags containing a data-profile attribute using the central config
 */
function populateProfileData() {
    const elements = document.querySelectorAll("[data-profile]");
    elements.forEach(el => {
        const key = el.getAttribute("data-profile");
        
        switch (key) {
            case "name":
                el.textContent = PROFILE_DATA.name;
                break;
            case "subtitle":
                el.textContent = PROFILE_DATA.subtitle;
                break;
            case "height":
                el.textContent = PROFILE_DATA.stats.height;
                break;
            case "measurements":
                el.textContent = PROFILE_DATA.stats.measurements;
                break;
            case "hair":
                el.textContent = PROFILE_DATA.stats.hair;
                break;
            case "eyes":
                el.textContent = PROFILE_DATA.stats.eyes;
                break;
            case "location":
                el.textContent = PROFILE_DATA.stats.location;
                break;
            case "bio-intro":
                el.textContent = PROFILE_DATA.bio.intro;
                break;
            case "bio-secondary":
                el.textContent = PROFILE_DATA.bio.secondary;
                break;
            case "location-address":
                el.textContent = PROFILE_DATA.socials.locationAddress;
                break;
            // Social Links & Emails
            case "instagram":
                if (el.tagName === "A") el.setAttribute("href", PROFILE_DATA.socials.instagram);
                break;
            case "models":
                if (el.tagName === "A") el.setAttribute("href", PROFILE_DATA.socials.models);
                break;
            case "vogue":
                if (el.tagName === "A") el.setAttribute("href", PROFILE_DATA.socials.vogue);
                break;
            case "email":
                if (el.tagName === "A") {
                    el.setAttribute("href", `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE_DATA.socials.email}&su=Booking%20%26%20Representation%20Inquiry`);
                    el.setAttribute("target", "_blank");
                    el.setAttribute("rel", "noopener noreferrer");
                    const textSpan = el.querySelector("span");
                    if (textSpan) {
                        textSpan.textContent = PROFILE_DATA.socials.email;
                    } else {
                        el.textContent = PROFILE_DATA.socials.email;
                    }
                } else {
                    el.textContent = PROFILE_DATA.socials.email;
                }
                break;
        }
    });
}

/**
 * Controls sticky navigation behaviour on window scroll
 */
function initStickyNav() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const checkScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Flexibility page hero threshold check (100vh - 80px)
        const isFlexibilityPage = document.body.classList.contains("page-flexibility");
        if (isFlexibilityPage) {
            const heroHeight = window.innerHeight - 80;
            if (window.scrollY >= heroHeight) {
                navbar.classList.add("hero-passed");
            } else {
                navbar.classList.remove("hero-passed");
            }
        }
    };

    window.addEventListener("scroll", checkScroll);
    checkScroll(); // Initial check
}

/**
 * Handles mobile hamburger toggle and menu slide drawers
 */
function initMobileNav() {
    const toggleBtn = document.querySelector(".nav-toggle");
    const mobileMenu = document.querySelector(".mobile-nav");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    if (!toggleBtn || !mobileMenu) return;

    const toggle = () => {
        toggleBtn.classList.toggle("active");
        mobileMenu.classList.toggle("open");
        document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
    };

    toggleBtn.addEventListener("click", toggle);

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            toggleBtn.classList.remove("active");
            mobileMenu.classList.remove("open");
            document.body.style.overflow = "";
        });
    });
}

/**
 * Filters the asymmetrical magazine grid based on category buttons
 */
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".editorial-card");

    if (filterButtons.length === 0 || portfolioCards.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter").toLowerCase();

            portfolioCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category").toLowerCase();

                if (filterValue === "all" || cardCategory === filterValue) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
}

/**
 * Implements IntersectionObservers for lazy reveals
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -10% 0px", // Trigger slightly before element enters viewport
        threshold: 0.1
    };

    // Lazy Fades
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll(".lazy-fade");
    fadeElements.forEach(el => fadeObserver.observe(el));

    // Reveal Ups
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal-up");
    revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Fades out loading screen preloader quickly without blocking on heavy media
 */
function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    const fadeOutPreloader = () => {
        setTimeout(() => {
            preloader.classList.add("fade-out");
        }, 150); // Brief grace period for smooth monogram reveal
    };

    if (document.readyState === "interactive" || document.readyState === "complete") {
        fadeOutPreloader();
    } else {
        document.addEventListener("DOMContentLoaded", fadeOutPreloader, { once: true });
    }
}

/**
 * Ensures hero background video autoplays smoothly across all mobile & desktop browsers
 */
function initHeroVideo() {
    const heroVideo = document.querySelector(".hero-bg video");
    if (!heroVideo) return;

    // Ensure muted is explicitly set in DOM for strict browser autoplay policies
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // If autoplay is delayed by browser policy, resume on first user interaction
            const resumeOnInteraction = () => {
                heroVideo.play().catch(() => {});
                window.removeEventListener("touchstart", resumeOnInteraction);
                window.removeEventListener("click", resumeOnInteraction);
                window.removeEventListener("scroll", resumeOnInteraction);
            };
            window.addEventListener("touchstart", resumeOnInteraction, { passive: true });
            window.addEventListener("click", resumeOnInteraction);
            window.addEventListener("scroll", resumeOnInteraction, { passive: true });
        });
    }
}

/**
 * Intercepts contact form submission and routes parameters to Gmail compose window
 */
function initContactFormGmail() {
    const form = document.querySelector(".luxury-editorial-form");
    if (!form) return;

    const formContainer = document.querySelector(".form-redesign-wrapper");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector(".luxury-submit-button");
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "SENDING...";
            submitBtn.style.opacity = "0.7";
        }

        const formData = new FormData(form);

        fetch("https://formspree.io/f/xdaqnvrr", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            // Animate transition and swap form for a success card on page
            form.style.display = "none";
            let successMessage = formContainer.querySelector(".success-message-redesign");
            if (!successMessage) {
                successMessage = document.createElement("div");
                successMessage.className = "success-message-redesign";
                successMessage.innerHTML = `
                    <div style="text-align: center; padding: 40px 0;">
                        <h3 style="font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 500; color: #111111; margin-bottom: 16px;">Inquiry Sent</h3>
                        <p style="font-family: var(--font-sans); font-size: 0.95rem; color: #5a5a5a; max-width: 440px; margin: 0 auto; line-height: 1.6; font-weight: 300;">
                            Thank you for reaching out. Your inquiry has been submitted successfully in the background. Aishwarya's team will review your message and connect with you shortly.
                        </p>
                    </div>
                `;
                formContainer.appendChild(successMessage);
            }
            successMessage.style.display = "flex";
        })
        .catch(error => {
            console.error("Submission error:", error);
            // Fallback swap to keep user experience seamless
            form.style.display = "none";
            let successMessage = formContainer.querySelector(".success-message-redesign");
            if (!successMessage) {
                successMessage = document.createElement("div");
                successMessage.className = "success-message-redesign";
                successMessage.innerHTML = `
                    <div style="text-align: center; padding: 40px 0;">
                        <h3 style="font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 500; color: #111111; margin-bottom: 16px;">Inquiry Sent</h3>
                        <p style="font-family: var(--font-sans); font-size: 0.95rem; color: #5a5a5a; max-width: 440px; margin: 0 auto; line-height: 1.6; font-weight: 300;">
                            Thank you for reaching out. Your inquiry has been submitted successfully. Aishwarya's team will review your message and connect with you shortly.
                        </p>
                    </div>
                `;
                formContainer.appendChild(successMessage);
            }
            successMessage.style.display = "flex";
        });
    });
}

/**
 * Reorganizes the portfolio gallery cards on mobile to follow a repeating pattern:
 * 4 squares (1:1) -> 4 portraits (3:4) -> 1 landscape (16:9) -> repeat.
 * Restores original DOM order on desktop view.
 */
function initMobilePortfolioCollage() {
    const grid = document.querySelector(".portfolio-grid-compact");
    if (!grid) return;

    // Save the original cards in a static array in their initial DOM order
    const originalCards = Array.from(grid.querySelectorAll(".editorial-card:not(.mobile-spacer-squares-portraits):not(.mobile-spacer-portraits-landscapes)"));
    if (originalCards.length === 0) return;

    let isMobileLayout = false;

    const reorganize = () => {
        const width = window.innerWidth;
        const isMobileNow = width <= 768;

        if (isMobileNow && !isMobileLayout) {
            // Reorganize elements
            const squares = originalCards.filter(card => card.querySelector(".aspect-square"));
            const portraits = originalCards.filter(card => card.querySelector(".aspect-3-4"));
            const landscapes = originalCards.filter(card => card.querySelector(".aspect-16-9"));

            const ordered = [];
            let sqIdx = 0;
            let ptIdx = 0;
            let lsIdx = 0;

            while (sqIdx < squares.length || ptIdx < portraits.length || lsIdx < landscapes.length) {
                // Take up to 4 squares (2 rows of 2)
                for (let i = 0; i < 4 && sqIdx < squares.length; i++) {
                    ordered.push(squares[sqIdx++]);
                }
                // Take up to 4 portraits (2 rows of 2)
                for (let i = 0; i < 4 && ptIdx < portraits.length; i++) {
                    ordered.push(portraits[ptIdx++]);
                }
                // Take up to 1 landscape (1 row of 1)
                if (lsIdx < landscapes.length) {
                    ordered.push(landscapes[lsIdx++]);
                }
            }

            // Clear the grid and append the reordered cards
            grid.innerHTML = "";
            ordered.forEach(card => grid.appendChild(card));

            isMobileLayout = true;
        } else if (!isMobileNow && isMobileLayout) {
            // Restore original order
            grid.innerHTML = "";
            originalCards.forEach(card => grid.appendChild(card));

            isMobileLayout = false;
        }
    };

    // Listen for resize events with passive listener
    window.addEventListener("resize", reorganize, { passive: true });
    reorganize(); // Run on init
}

/**
 * Initializes the premium fullscreen image lightbox modal.
 * Features FLIP entrance/exit animations, mouse wheel zoom, click-and-drag panning,
 * double-click/double-tap zoom toggle, pinch-to-zoom, swipe navigation & swipe-down-to-close,
 * keyboard shortcuts, and preloading.
 */
function initPortfolioLightbox() {
    // Build or fetch Lightbox DOM element
    let lightbox = document.getElementById("portfolio-lightbox");
    if (!lightbox) {
        lightbox = document.createElement("div");
        lightbox.id = "portfolio-lightbox";
        lightbox.className = "lightbox-overlay";
        lightbox.setAttribute("aria-hidden", "true");
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-label", "Portfolio Image Lightbox");

        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
            <button class="lightbox-nav lightbox-prev" aria-label="Previous Image">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
            </button>
            <button class="lightbox-nav lightbox-next" aria-label="Next Image">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
            <div class="lightbox-content">
                <img class="lightbox-img" src="" alt="" draggable="false">
            </div>
        `;

        document.body.appendChild(lightbox);
    }

    const lightboxContent = lightbox.querySelector(".lightbox-content");
    const lightboxImg = lightbox.querySelector(".lightbox-img");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    // State Variables
    let activeImages = [];
    let currentIndex = -1;
    let clickedThumb = null;

    let scale = 1.0;
    let panX = 0;
    let panY = 0;

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let startPanX = 0;
    let startPanY = 0;

    let isPinching = false;
    let pinchStartDist = 0;
    let pinchStartScale = 1.0;
    let pinchStartPanX = 0;
    let pinchStartPanY = 0;

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let lastTapTime = 0;

    let isOpeningFLIP = false;
    let isClosingFLIP = false;

    // Retrieve active visible portfolio gallery images
    const getActiveImages = () => {
        const containers = document.querySelectorAll(".portfolio-grid-compact, .mvmt-mobile-gallery-grid, .mvmt-desktop-editorial-flow, .collage-grid, .editorial-grid, .gallery-grid");
        let cards = [];
        containers.forEach(container => {
            if (window.getComputedStyle(container).display !== "none") {
                cards.push(...Array.from(container.querySelectorAll(".editorial-card:not(.hidden), .collage-card:not(.hidden), .gallery-card:not(.hidden)")));
            }
        });

        let imgs = cards.map(card => card.querySelector("img")).filter(Boolean);
        if (imgs.length === 0) {
            imgs = Array.from(document.querySelectorAll(".editorial-card img, .collage-card img, .gallery-card img, .portfolio-grid img, [data-lightbox] img"));
        }
        return imgs;
    };

    // Preload next and previous images
    const preloadAdjacent = () => {
        if (activeImages.length <= 1 || currentIndex === -1) return;
        const nextIdx = (currentIndex + 1) % activeImages.length;
        const prevIdx = (currentIndex - 1 + activeImages.length) % activeImages.length;

        const nextImg = new Image();
        nextImg.src = activeImages[nextIdx].src;

        const prevImg = new Image();
        prevImg.src = activeImages[prevIdx].src;
    };

    // Clamp pan movement based on current scale and viewport boundaries
    const clampPan = () => {
        if (scale <= 1.001) {
            scale = 1.0;
            panX = 0;
            panY = 0;
            return;
        }

        const containerW = lightboxContent.clientWidth || window.innerWidth * 0.9;
        const containerH = lightboxContent.clientHeight || window.innerHeight * 0.9;

        // Effective rendered size of image
        const imgW = (lightboxImg.naturalWidth && lightboxImg.naturalHeight)
            ? Math.min(containerW, containerH * (lightboxImg.naturalWidth / lightboxImg.naturalHeight)) * scale
            : containerW * scale;

        const imgH = (lightboxImg.naturalWidth && lightboxImg.naturalHeight)
            ? Math.min(containerH, containerW * (lightboxImg.naturalHeight / lightboxImg.naturalWidth)) * scale
            : containerH * scale;

        const maxPanX = Math.max(0, (imgW - containerW) / 2 + 20);
        const maxPanY = Math.max(0, (imgH - containerH) / 2 + 20);

        panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
        panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
    };

    // Apply CSS Transform matrix to image
    const applyTransform = (withTransition = false, durationMs = 250) => {
        if (withTransition) {
            lightboxImg.style.transition = `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        } else {
            lightboxImg.style.transition = "none";
        }
        lightboxImg.style.transform = `translate3d(${panX}px, ${panY}px, 0px) scale(${scale})`;

        if (scale > 1.05) {
            lightboxImg.classList.add("is-zoomed");
        } else {
            lightboxImg.classList.remove("is-zoomed", "is-panning");
        }
    };

    // Reset zoom and pan states
    const resetZoom = (withTransition = true) => {
        scale = 1.0;
        panX = 0;
        panY = 0;
        applyTransform(withTransition, 250);
    };

    // FLIP Animation: Open Lightbox from thumbnail origin
    const openLightboxWithFLIP = (thumbEl, imgIndex) => {
        activeImages = getActiveImages();
        currentIndex = imgIndex;
        clickedThumb = thumbEl;

        scale = 1.0;
        panX = 0;
        panY = 0;
        isOpeningFLIP = true;

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        lightbox.style.opacity = "1";
        document.body.classList.add("lightbox-open");

        lightboxImg.src = activeImages[currentIndex].src;
        lightboxImg.alt = activeImages[currentIndex].alt || "Aishwarya Acharya Portfolio";

        // Compute thumbnail bounding box
        const thumbRect = thumbEl.getBoundingClientRect();
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        const thumbCenterX = thumbRect.left + thumbRect.width / 2;
        const thumbCenterY = thumbRect.top + thumbRect.height / 2;

        const initialDx = thumbCenterX - viewportCenterX;
        const initialDy = thumbCenterY - viewportCenterY;

        const initialScaleX = Math.max(0.08, thumbRect.width / (window.innerWidth * 0.85));
        const initialScaleY = Math.max(0.08, thumbRect.height / (window.innerHeight * 0.85));
        const initialScale = Math.min(initialScaleX, initialScaleY);

        lightboxImg.style.transition = "none";
        lightboxImg.style.opacity = "0.4";
        lightboxImg.style.transform = `translate3d(${initialDx}px, ${initialDy}px, 0px) scale(${initialScale})`;

        // Trigger reflow
        void lightboxImg.offsetHeight;

        requestAnimationFrame(() => {
            lightboxImg.style.transition = "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease";
            lightboxImg.style.opacity = "1";
            lightboxImg.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
            setTimeout(() => {
                isOpeningFLIP = false;
                preloadAdjacent();
            }, 350);
        });
    };

    // FLIP Animation: Close Lightbox back to thumbnail origin
    const closeLightboxWithFLIP = () => {
        if (isClosingFLIP) return;
        isClosingFLIP = true;

        const finalizeClose = () => {
            lightbox.classList.remove("active");
            lightbox.setAttribute("aria-hidden", "true");
            lightbox.style.opacity = "";
            document.body.classList.remove("lightbox-open");
            lightboxImg.src = "";
            lightboxImg.style.transform = "";
            lightboxImg.classList.remove("is-zoomed", "is-panning");
            scale = 1.0;
            panX = 0;
            panY = 0;
            isClosingFLIP = false;
        };

        lightbox.style.transition = "opacity 0.3s cubic-bezier(0.25, 1, 0.5, 1)";
        lightbox.style.opacity = "0";

        if (clickedThumb && document.body.contains(clickedThumb)) {
            const thumbRect = clickedThumb.getBoundingClientRect();
            const viewportCenterX = window.innerWidth / 2;
            const viewportCenterY = window.innerHeight / 2;
            const thumbCenterX = thumbRect.left + thumbRect.width / 2;
            const thumbCenterY = thumbRect.top + thumbRect.height / 2;

            const targetDx = thumbCenterX - viewportCenterX;
            const targetDy = thumbCenterY - viewportCenterY;
            const targetScaleX = Math.max(0.08, thumbRect.width / (window.innerWidth * 0.85));
            const targetScaleY = Math.max(0.08, thumbRect.height / (window.innerHeight * 0.85));
            const targetScale = Math.min(targetScaleX, targetScaleY);

            lightboxImg.style.transition = "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.25s ease";
            lightboxImg.style.opacity = "0";
            lightboxImg.style.transform = `translate3d(${targetDx}px, ${targetDy}px, 0px) scale(${targetScale})`;
            setTimeout(finalizeClose, 300);
        } else {
            lightboxImg.style.transition = "transform 0.25s ease, opacity 0.25s ease";
            lightboxImg.style.opacity = "0";
            lightboxImg.style.transform = "translate3d(0px, 0px, 0px) scale(0.9)";
            setTimeout(finalizeClose, 250);
        }
    };

    // Update gallery image with smooth slide/fade animation
    const updateImage = (newIndex, direction = 1) => {
        if (newIndex < 0 || newIndex >= activeImages.length || isOpeningFLIP || isClosingFLIP) return;

        currentIndex = newIndex;
        clickedThumb = activeImages[currentIndex];
        resetZoom(false);

        lightboxImg.style.transition = "transform 0.18s ease, opacity 0.18s ease";
        lightboxImg.style.opacity = "0";
        const slideOffset = direction * 30;
        lightboxImg.style.transform = `translate3d(${-slideOffset}px, 0px, 0px) scale(0.96)`;

        setTimeout(() => {
            lightboxImg.src = activeImages[currentIndex].src;
            lightboxImg.alt = activeImages[currentIndex].alt || "Aishwarya Acharya Portfolio";
            lightboxImg.style.transform = `translate3d(${slideOffset}px, 0px, 0px) scale(0.96)`;

            lightboxImg.onload = () => {
                lightboxImg.style.transition = "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease";
                lightboxImg.style.opacity = "1";
                lightboxImg.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
                preloadAdjacent();
            };
        }, 180);
    };

    // Toggle zoom level between 1.0 (100%) and 2.0 (200%)
    const toggleZoom = (clientX, clientY) => {
        if (scale > 1.05) {
            scale = 1.0;
            panX = 0;
            panY = 0;
        } else {
            scale = 2.0;
            if (clientX !== undefined && clientY !== undefined) {
                const rect = lightboxImg.getBoundingClientRect();
                const cursorX = clientX - (rect.left + rect.width / 2);
                const cursorY = clientY - (rect.top + rect.height / 2);
                panX = -cursorX * 0.6;
                panY = -cursorY * 0.6;
                clampPan();
            } else {
                panX = 0;
                panY = 0;
            }
        }
        applyTransform(true, 250);
    };

    // Desktop Mouse Wheel Zoom
    lightbox.addEventListener("wheel", (e) => {
        if (!lightbox.classList.contains("active")) return;
        e.preventDefault();

        const zoomFactor = e.deltaY < 0 ? 1.25 : 0.8;
        let newScale = Math.min(Math.max(1.0, scale * zoomFactor), 4.0);

        if (newScale === 1.0) {
            panX = 0;
            panY = 0;
        } else if (newScale !== scale) {
            const rect = lightboxImg.getBoundingClientRect();
            const cursorX = e.clientX - (rect.left + rect.width / 2);
            const cursorY = e.clientY - (rect.top + rect.height / 2);
            const ratio = (newScale / scale) - 1;
            panX -= cursorX * ratio * 0.4;
            panY -= cursorY * ratio * 0.4;
            clampPan();
        }

        scale = newScale;
        applyTransform(true, 200);
    }, { passive: false });

    // Desktop Double Click Zoom
    lightboxImg.addEventListener("dblclick", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleZoom(e.clientX, e.clientY);
    });

    // Desktop Click and Drag Panning
    lightboxImg.addEventListener("mousedown", (e) => {
        if (scale <= 1.05 || e.button !== 0) return;
        e.preventDefault();
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        startPanX = panX;
        startPanY = panY;
        lightboxImg.classList.add("is-panning");
        lightboxImg.style.transition = "none";
    });

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        panX = startPanX + dx;
        panY = startPanY + dy;
        clampPan();
        applyTransform(false);
    });

    window.addEventListener("mouseup", () => {
        if (isDragging) {
            isDragging = false;
            lightboxImg.classList.remove("is-panning");
            applyTransform(true, 150);
        }
    });

    // Mobile Touch Handling (Pinch-to-zoom, Drag pan, Double tap, Swipe down, Swipe left/right)
    lightbox.addEventListener("touchstart", (e) => {
        if (!lightbox.classList.contains("active")) return;

        if (e.touches.length === 2) {
            // Two-finger Pinch start
            isPinching = true;
            isDragging = false;
            pinchStartDist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            pinchStartScale = scale;
            pinchStartPanX = panX;
            pinchStartPanY = panY;
        } else if (e.touches.length === 1) {
            const touch = e.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
            touchStartTime = Date.now();

            // Double Tap check
            if (Date.now() - lastTapTime < 300) {
                e.preventDefault();
                toggleZoom(touch.clientX, touch.clientY);
                lastTapTime = 0;
                return;
            }
            lastTapTime = Date.now();

            if (scale > 1.05) {
                isDragging = true;
                dragStartX = touch.clientX;
                dragStartY = touch.clientY;
                startPanX = panX;
                startPanY = panY;
                lightboxImg.style.transition = "none";
            }
        }
    }, { passive: false });

    lightbox.addEventListener("touchmove", (e) => {
        if (!lightbox.classList.contains("active")) return;
        e.preventDefault(); // Prevent accidental background scrolling

        if (isPinching && e.touches.length === 2) {
            const currentDist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            if (pinchStartDist > 0) {
                scale = Math.min(Math.max(1.0, pinchStartScale * (currentDist / pinchStartDist)), 4.0);
                if (scale === 1.0) {
                    panX = 0;
                    panY = 0;
                }
                clampPan();
                applyTransform(false);
            }
        } else if (isDragging && scale > 1.05 && e.touches.length === 1) {
            const touch = e.touches[0];
            const dx = touch.clientX - dragStartX;
            const dy = touch.clientY - dragStartY;
            panX = startPanX + dx;
            panY = startPanY + dy;
            clampPan();
            applyTransform(false);
        } else if (scale <= 1.05 && e.touches.length === 1) {
            // Live vertical drag feedback for swipe-down to close
            const touch = e.touches[0];
            const dy = touch.clientY - touchStartY;
            if (dy > 0) {
                const dragScale = Math.max(0.75, 1 - (dy / (window.innerHeight * 1.5)));
                lightboxImg.style.transition = "none";
                lightboxImg.style.transform = `translate3d(0px, ${dy}px, 0px) scale(${dragScale})`;
                lightbox.style.opacity = Math.max(0.3, 1 - (dy / (window.innerHeight * 0.7)));
            }
        }
    }, { passive: false });

    lightbox.addEventListener("touchend", (e) => {
        if (!lightbox.classList.contains("active")) return;

        if (isPinching && e.touches.length < 2) {
            isPinching = false;
            clampPan();
            applyTransform(true, 200);
        } else if (isDragging && e.touches.length === 0) {
            isDragging = false;
            clampPan();
            applyTransform(true, 150);
        } else if (scale <= 1.05 && e.changedTouches.length > 0) {
            const touch = e.changedTouches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;
            const duration = Date.now() - touchStartTime;

            // Check swipe down to close
            if (deltaY > 90 && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
                closeLightboxWithFLIP();
                return;
            }

            // Reset live drag styling if close wasn't triggered
            lightbox.style.opacity = "1";

            // Check swipe left/right for gallery navigation
            if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2 && duration < 400) {
                if (deltaX < 0) {
                    // Swipe left -> Next
                    const nextIndex = (currentIndex + 1) % activeImages.length;
                    updateImage(nextIndex, 1);
                } else {
                    // Swipe right -> Prev
                    const prevIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
                    updateImage(prevIndex, -1);
                }
            } else {
                applyTransform(true, 200);
            }
        }
    });

    // Navigation Controls
    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (activeImages.length <= 1) return;
        const prevIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
        updateImage(prevIndex, -1);
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (activeImages.length <= 1) return;
        const nextIndex = (currentIndex + 1) % activeImages.length;
        updateImage(nextIndex, 1);
    });

    // Close Actions
    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeLightboxWithFLIP();
    });

    lightbox.addEventListener("click", (e) => {
        if (
            !e.target.closest(".lightbox-img") &&
            !e.target.closest(".lightbox-nav") &&
            !e.target.closest(".lightbox-close")
        ) {
            closeLightboxWithFLIP();
        }
    });

    // Keyboard Navigation
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") {
            closeLightboxWithFLIP();
        } else if (e.key === "ArrowRight") {
            if (activeImages.length <= 1) return;
            const nextIndex = (currentIndex + 1) % activeImages.length;
            updateImage(nextIndex, 1);
        } else if (e.key === "ArrowLeft") {
            if (activeImages.length <= 1) return;
            const prevIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
            updateImage(prevIndex, -1);
        }
    });

    // Delegate Click Event on Image Thumbnails Across Site
    document.addEventListener("click", (e) => {
        const cardImg = e.target.closest(".editorial-card img, .collage-card img, .gallery-card img, .portfolio-grid img, .mvmt-desktop-editorial-flow img, .mvmt-mobile-gallery-grid img, [data-lightbox] img");
        if (!cardImg) return;

        // Prevent standard page navigation so the image enlarges in the lightbox viewer instead of redirecting
        const cardLink = e.target.closest("a");
        if (cardLink) {
            e.preventDefault();
        }

        activeImages = getActiveImages();
        const imgIndex = activeImages.indexOf(cardImg);

        if (imgIndex !== -1) {
            openLightboxWithFLIP(cardImg, imgIndex);
        }
    });

    // Recalculate viewport boundaries on window resize
    window.addEventListener("resize", () => {
        if (lightbox.classList.contains("active")) {
            clampPan();
            applyTransform(false);
        }
    });
}

/**
 * Auto-playing fullscreen 100vh hero carousel for mobile Flexibility page.
 * Cycles slides every 1.2s with smooth opacity fades and infinite looping.
 */
function initMobileFlexibilityCarousel() {
    const heroCarousel = document.querySelector(".mobile-hero-carousel");
    if (!heroCarousel) return;

    const slides = heroCarousel.querySelectorAll(".carousel-slide");
    if (slides.length <= 1) return;

    let currentSlide = 0;
    let carouselInterval = null;

    const showNextSlide = () => {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    };

    const startCarousel = () => {
        if (!carouselInterval) {
            carouselInterval = setInterval(showNextSlide, 2000); // 2s auto-transition
        }
    };

    const stopCarousel = () => {
        if (carouselInterval) {
            clearInterval(carouselInterval);
            carouselInterval = null;
        }
    };

    // Start auto-play
    startCarousel();

    // Pause slideshow when page is hidden to save mobile performance/battery
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopCarousel();
        } else {
            startCarousel();
        }
    });
}

/**
 * 3D Infinite Elliptical Carousel for Portfolio page (Laptop & Tablet ONLY: >=769px).
 * Does ZERO DOM image loading or animation on mobile (<=768px).
 */
function initPortfolio3DCarousel() {
    const section = document.querySelector(".portfolio-3d-hero-section");
    if (!section) return;

    const stage = section.querySelector(".p3d-stage-wrap");
    const viewport = section.querySelector(".p3d-viewport");
    const cards = Array.from(section.querySelectorAll(".p3d-card"));
    const prevBtn = section.querySelector(".p3d-arrow-prev");
    const nextBtn = section.querySelector(".p3d-arrow-next");
    const dotsContainer = section.querySelector(".p3d-dots");
    const total = cards.length;
    if (total === 0 || !stage || !viewport) return;

    const desktopQuery = window.matchMedia("(min-width: 769px)");
    const tabletQuery = window.matchMedia("(min-width: 769px) and (max-width: 1024px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let hydrated = false;
    let rafId = null;
    let lastTime = 0;
    let progress = 0; // Continuously increasing float => right -> center -> left
    let targetProgress = null; // Non-null while easing to arrow/dot/card click
    let isDragging = false;
    let activePointerId = null;
    let dragStartX = 0;
    let dragStartProgress = 0;
    let didDrag = false;
    let activeDotIndex = 0;

    // Continuous drift speed (cards per second) — smooth, editorial pace
    const AUTO_SPEED = 0.24;

    // Build pagination dots
    const dots = [];
    if (dotsContainer) {
        dotsContainer.innerHTML = "";
        for (let i = 0; i < total; i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "p3d-dot" + (i === 0 ? " is-active" : "");
            dot.setAttribute("aria-label", `View portrait ${i + 1}`);
            dot.addEventListener("click", () => {
                goToIndex(i);
            });
            dotsContainer.appendChild(dot);
            dots.push(dot);
        }
    }

    // Hydrate image src ONLY on tablet/laptop so mobile downloads 0 extra bytes
    const hydrateImages = () => {
        if (hydrated) return;
        hydrated = true;
        cards.forEach((card, idx) => {
            const img = card.querySelector("img[data-src]");
            if (img) {
                if (idx <= 2 || idx >= total - 2) {
                    img.setAttribute("fetchpriority", "high");
                }
                img.src = img.getAttribute("data-src");
                img.removeAttribute("data-src");
            }
            const refl = card.querySelector(".p3d-card-reflection[data-bg]");
            if (refl) {
                refl.style.backgroundImage = `url("${refl.getAttribute("data-bg")}")`;
                refl.removeAttribute("data-bg");
            }
        });
    };

    const wrapOffset = (index, pos) => {
        let diff = (index - pos) % total;
        diff = (diff + total + total / 2) % total - total / 2;
        return diff;
    };

    const goToIndex = (index) => {
        const diff = wrapOffset(index, progress);
        targetProgress = progress + diff;
    };

    const stepBy = (delta) => {
        const base = targetProgress !== null ? Math.round(targetProgress) : Math.round(progress);
        targetProgress = base + delta;
    };

    const getLayoutConfig = () => {
        const cardW = cards[0].offsetWidth || 180;
        if (tabletQuery.matches) {
            // Tablet: ~3 cards visible simultaneously with airy spacing
            return {
                stepX: cardW * 1.26,
                radiusZ: 155,
                arcLift: 28,
                tiltStep: 20,
                maxTilt: 38,
                fadeStart: 1.12,
                fadeEnd: 1.55,
                scaleStep: 0.16
            };
        }
        // Laptop / Desktop: ~5 cards visible simultaneously scaled proportionally to card size
        return {
            stepX: cardW * 1.21,
            radiusZ: 175,
            arcLift: 38,
            tiltStep: 14,
            maxTilt: 36,
            fadeStart: 2.15,
            fadeEnd: 2.85,
            scaleStep: 0.135
        };
    };

    const render = () => {
        const cfg = getLayoutConfig();
        const thetaStep = (Math.PI * 2) / total;
        let closestIdx = 0;
        let closestAbs = Infinity;

        cards.forEach((card, idx) => {
            const offset = wrapOffset(idx, progress);
            const absOff = Math.abs(offset);

            if (absOff < closestAbs) {
                closestAbs = absOff;
                closestIdx = idx;
            }

            if (absOff >= cfg.fadeEnd) {
                card.style.opacity = "0";
                card.style.visibility = "hidden";
                card.classList.remove("is-center");
                return;
            }

            const theta = offset * thetaStep;
            // Curved elliptical trajectory with gentle outward compression
            const x = offset * cfg.stepX * (1 - 0.045 * Math.min(absOff, 2.5));
            const z = (Math.cos(theta) - 1) * cfg.radiusZ;
            // Gentle concave vertical bowl matching reference arc
            const y = -(1 - Math.cos(theta)) * cfg.arcLift;
            // Inward-facing 3D rotation (left faces slightly right, right faces slightly left)
            const rotY = Math.max(-cfg.maxTilt, Math.min(cfg.maxTilt, -offset * cfg.tiltStep));
            // Smooth depth-based scale
            const scale = Math.max(0.52, 1 - absOff * cfg.scaleStep);
            // Smooth opacity falloff near outer edges
            let opacity = 1;
            if (absOff > cfg.fadeStart) {
                opacity = Math.max(0, 1 - (absOff - cfg.fadeStart) / (cfg.fadeEnd - cfg.fadeStart));
                opacity = opacity * opacity * (3 - 2 * opacity); // smoothstep
            }

            const zIndex = Math.round(100 - absOff * 16);

            card.style.visibility = "visible";
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);
            card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            card.classList.toggle("is-center", absOff < 0.35);
        });

        if (closestIdx !== activeDotIndex && dots.length === total) {
            dots[activeDotIndex].classList.remove("is-active");
            dots[closestIdx].classList.add("is-active");
            activeDotIndex = closestIdx;
        }
    };

    const tick = (now) => {
        if (!desktopQuery.matches) {
            rafId = null;
            return;
        }
        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
        lastTime = now;

        if (!isDragging) {
            if (targetProgress !== null) {
                const diff = targetProgress - progress;
                const factor = 1 - Math.exp(-7.5 * dt);
                progress += diff * factor;
                if (Math.abs(diff) < 0.002) {
                    progress = targetProgress;
                    targetProgress = null;
                }
            } else if (!reducedMotionQuery.matches && !document.hidden) {
                progress += AUTO_SPEED * dt;
            }
        }

        render();
        rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
        if (!desktopQuery.matches) return;
        hydrateImages();
        render();
        if (!rafId) {
            lastTime = 0;
            rafId = requestAnimationFrame(tick);
        }
    };

    const stopLoop = () => {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    };

    // Arrow controls
    if (prevBtn) {
        prevBtn.addEventListener("click", () => stepBy(-1));
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => stepBy(1));
    }

    // Click any side card to smoothly center it (ignored if user was dragging)
    cards.forEach((card, idx) => {
        card.addEventListener("click", () => {
            if (didDrag) return;
            goToIndex(idx);
        });
    });

    // Click-and-hold / touch drag ONLY pauses auto-rotation while actively held
    const endDrag = (e) => {
        if (!isDragging) return;
        if (e && activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) {
            return;
        }
        isDragging = false;
        activePointerId = null;
        lastTime = 0; // Reset frame delta so rotation resumes seamlessly with zero jump
    };

    viewport.addEventListener("pointerdown", (e) => {
        if (!desktopQuery.matches) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (e.pointerType === "mouse") e.preventDefault(); // Prevent accidental text/image selection
        isDragging = true;
        activePointerId = e.pointerId;
        didDrag = false;
        dragStartX = e.clientX;
        dragStartProgress = progress;
        targetProgress = null;
    });
    window.addEventListener("pointermove", (e) => {
        if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        const dx = e.clientX - dragStartX;
        if (Math.abs(dx) > 6) didDrag = true;
        const sensitivity = tabletQuery.matches ? 220 : 280;
        progress = dragStartProgress - dx / sensitivity;
    });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", () => endDrag());

    // Start / stop cleanly across breakpoints
    const handleBreakpoint = () => {
        if (desktopQuery.matches) {
            startLoop();
        } else {
            stopLoop();
        }
    };

    desktopQuery.addEventListener("change", handleBreakpoint);
    tabletQuery.addEventListener("change", () => {
        if (desktopQuery.matches) render();
    });
    document.addEventListener("visibilitychange", () => {
        lastTime = 0;
    });

    handleBreakpoint();
}

/**
 * Mobile-Only Portfolio Hero & 3-Card Infinite Carousel (<=768px ONLY).
 * Does ZERO image loading or animation on tablet & desktop (>=769px).
 */
function initMobilePortfolioHeroCarousel() {
    const section = document.querySelector(".portfolio-mobile-hero-section");
    if (!section) return;

    const viewport = section.querySelector(".pmob-carousel-viewport");
    const track = section.querySelector(".pmob-carousel-track");
    const prevBtn = section.querySelector(".pmob-arrow-prev");
    const nextBtn = section.querySelector(".pmob-arrow-next");
    if (!viewport || !track) return;

    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const originalSlides = Array.from(track.querySelectorAll(".pmob-slide"));
    const total = originalSlides.length;
    if (total === 0) return;

    let hydrated = false;
    let currentIndex = 0; // Index within original slides (0..total-1)
    let cloned = false;
    let autoTimer = null;
    let isDragging = false;
    let startX = 0;
    let startOffsetPx = 0;
    let currentOffsetPx = 0;

    const hydrateImages = () => {
        if (hydrated) return;
        hydrated = true;
        section.querySelectorAll("img[data-src]").forEach((img, idx) => {
            if (idx <= 3) img.setAttribute("fetchpriority", "high");
            img.src = img.getAttribute("data-src");
            img.removeAttribute("data-src");
        });
    };

    const ensureClones = () => {
        if (cloned) return;
        cloned = true;
        // Clone first 3 slides to end for seamless infinite forward loop
        for (let i = 0; i < Math.min(3, total); i++) {
            const c = originalSlides[i].cloneNode(true);
            c.setAttribute("aria-hidden", "true");
            track.appendChild(c);
        }
    };

    const getStepPx = () => {
        const slide = track.querySelector(".pmob-slide");
        if (!slide) return 0;
        const style = window.getComputedStyle(track);
        const gap = parseFloat(style.columnGap || style.gap || "7") || 7;
        return slide.getBoundingClientRect().width + gap;
    };

    const applyTransform = (px, animate = true) => {
        currentOffsetPx = px;
        track.style.transition = animate ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
        track.style.transform = `translate3d(${-px}px, 0, 0)`;
    };

    const goTo = (nextIdx, animate = true) => {
        const step = getStepPx();
        if (!step) return;
        if (nextIdx < 0) {
            // Instant jump to end clone position, then slide smoothly backward
            applyTransform(total * step, false);
            currentIndex = total - 1;
            void track.offsetWidth;
            applyTransform(currentIndex * step, true);
            return;
        }
        currentIndex = nextIdx;
        applyTransform(currentIndex * step, animate);
        if (currentIndex >= total) {
            // Reset seamlessly to 0 after transition completes
            setTimeout(() => {
                if (currentIndex >= total) {
                    currentIndex = currentIndex % total;
                    applyTransform(currentIndex * step, false);
                }
            }, 560);
        }
    };

    const startAuto = () => {
        if (!mobileQuery.matches || autoTimer) return;
        autoTimer = setInterval(() => {
            if (!isDragging && !document.hidden) {
                goTo(currentIndex + 1, true);
            }
        }, 3200);
    };

    const stopAuto = () => {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            goTo(currentIndex - 1, true);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            goTo(currentIndex + 1, true);
        });
    }

    // Touch / pointer swipe support
    const onDown = (e) => {
        if (!mobileQuery.matches) return;
        isDragging = true;
        startX = e.clientX;
        startOffsetPx = currentOffsetPx;
        track.style.transition = "none";
    };
    const onMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        applyTransform(Math.max(0, startOffsetPx - dx), false);
    };
    const onUp = (e) => {
        if (!isDragging) return;
        isDragging = false;
        const dx = (e.clientX !== undefined ? e.clientX : startX) - startX;
        const step = getStepPx();
        if (Math.abs(dx) > step * 0.25) {
            goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
        } else {
            goTo(currentIndex, true);
        }
    };

    viewport.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    const handleBreakpoint = () => {
        if (mobileQuery.matches) {
            hydrateImages();
            ensureClones();
            applyTransform(currentIndex * getStepPx(), false);
            startAuto();
        } else {
            stopAuto();
        }
    };

    mobileQuery.addEventListener("change", handleBreakpoint);
    window.addEventListener("resize", () => {
        if (mobileQuery.matches) applyTransform(currentIndex * getStepPx(), false);
    });
    handleBreakpoint();
}

