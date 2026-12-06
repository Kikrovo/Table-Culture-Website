const marquee = document.querySelector(".trust-marquee");
const track = document.querySelector(".trust-track");
const group = document.querySelector(".trust-group");

if (marquee && track && group) {
  // Remove any existing duplicate groups
  track.querySelectorAll(".trust-group:not(:first-child)")
    .forEach(item => item.remove());

  // Add enough copies to fill the viewport
  const groupWidth = group.getBoundingClientRect().width;
  track.style.setProperty("--group-width", `${groupWidth}px`);
  const copies = Math.max(
    2,
    Math.ceil(marquee.clientWidth / groupWidth) + 1
  );

  for (let i = 1; i < copies; i++) {
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  }
}

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});



const quoteForm = document.getElementById("quote-form");
const formStatus = document.getElementById("form-status");

quoteForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const submitButton = quoteForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    formStatus.textContent = "Sending your request...";

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                Accept: "application/json"
            },
            body: formData
        });

        const result = await response.json();

        if (response.status === 429) {
            formStatus.textContent =
                "Too many requests. Please try again later.";
            return;
        }

        if (!response.ok || !result.success) {
            throw new Error("Failed to submit quote request");
        }

        formStatus.textContent =
            "Your request has been submitted successfully!";

        quoteForm.reset();

    } catch (error) {
        console.error("Quote submission error:", error);
        formStatus.textContent =
            "Something went wrong. Please try again.";
    } finally {
        submitButton.disabled = false;
    }
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");

if (menuToggle && siteHeader) {
  function closeMenu() {
    siteHeader.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  closeMenu();

  menuToggle.addEventListener("click", () => {
    const open = siteHeader.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  siteHeader.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.matchMedia("(max-width: 1500px)").addEventListener("change", closeMenu);
}