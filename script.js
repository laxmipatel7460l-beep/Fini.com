// 1. Pre-Set Income Configuration (Daily ₹500, Monthly ₹15,000, Yearly/Annual ₹1,80,000)
const incomePreset = {
  daily: 500,
  monthly: 15000,
  annual: 15000 * 12
};

const formatINR = (num) => "₹" + Number(num).toLocaleString("en-IN");

function initIncomeValues() {
  const d = document.getElementById("dailyAmount");
  const m = document.getElementById("monthlyAmount");
  const a = document.getElementById("annualAmount");
  if (d) d.textContent = formatINR(incomePreset.daily);
  if (m) m.textContent = formatINR(incomePreset.monthly);
  if (a) a.textContent = formatINR(incomePreset.annual);
}
initIncomeValues();

// 2. Scroll Reveal Observer
const revealBlocks = document.querySelectorAll(".reveal-block");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
revealBlocks.forEach((el) => revealObserver.observe(el));

// 3. Active Navbar Tab Highlight on Scroll
const navTabs = document.querySelectorAll(".nav-tab");
const trackedSections = ["overview", "qualities", "income", "playbook", "milestones"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 140;
  trackedSections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navTabs.forEach((tab) => {
        tab.classList.toggle("active", tab.getAttribute("href") === `#${sec.id}`);
      });
    }
  });
});

// 4. Interactive Playbook Tabs
const playbookData = {
  web: {
    title: "Clean Front-End Architecture",
    subtitle: "Semantic structure, responsive layouts, and interactive JavaScript built from first principles.",
    cards: [
      {
        heading: "HTML5 & CSS3 Craft",
        copy: "Readable markup, deliberate spacing, classic editorial hierarchy, and adaptive layouts across screens."
      },
      {
        heading: "Interactive JavaScript",
        copy: "Instant search filtering, dynamic tabs, modal profile views, and smooth state handling."
      }
    ]
  },
  trading: {
    title: "Market Observation & Timing",
    subtitle: "Treating trading as a structured craft rooted in charts, momentum, and emotional control.",
    cards: [
      {
        heading: "Price & Trend Focus",
        copy: "Observing chart structure and key levels instead of chasing noisy rumors."
      },
      {
        heading: "Composure Under Pressure",
        copy: "Keeping decisions calm and measured when market pace picks up."
      }
    ]
  },
  execution: {
    title: "Discipline, Grid6 & Ground Reality",
    subtitle: "Combining Class 11th PCM studies, Grid6 team leadership, and real-world business awareness.",
    cards: [
      {
        heading: "Team & Task Ownership",
        copy: "Leading Grid6 and turning concepts into working web builds with clear accountability."
      },
      {
        heading: "Practical Roots in Indore",
        copy: "Growing up around family commerce and farm rhythms builds real-world adaptability."
      }
    ]
  }
};

const playbookPanel = document.getElementById("playbookPanel");
const playbookBtns = document.querySelectorAll(".playbook-btn");

function renderPlaybook(key) {
  const data = playbookData[key];
  if (!data || !playbookPanel) return;
  playbookPanel.innerHTML = `
    <h3 style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 1.9rem; line-height: 1.15;">${data.title}</h3>
    <p style="color: var(--muted); margin-top: 6px; max-width: 680px;">${data.subtitle}</p>
    <div class="playbook-grid">
      ${data.cards
        .map(
          (c) => `
        <div class="playbook-box">
          <h4>${c.heading}</h4>
          <p>${c.copy}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

playbookBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    playbookBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPlaybook(btn.dataset.playbook);
  });
});
renderPlaybook("web");

// 5. Live Navbar Search Bar
const searchInput = document.getElementById("portfolioSearch");
const searchResultsBox = document.getElementById("searchResultsBox");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const focusSearchBtn = document.getElementById("focusSearchBtn");

const searchIndex = [
  { label: "HTML, CSS & JavaScript", meta: "Qualities & Web Stack", targetId: "qualities" },
  { label: "Trading & Market Sense", meta: "Charts, Timing & Discipline", targetId: "qualities" },
  { label: "Class 11th (PCM) & Grid6", meta: "Academics & Team Leadership", targetId: "milestones" },
  { label: "Daily Income — ₹500", meta: "Pre-Set Income Tier", targetId: "income" },
  { label: "Monthly Income — ₹15,000", meta: "Pre-Set Income Tier", targetId: "income" },
  { label: "Yearly / Annual Income — ₹1,80,000", meta: "Pre-Set Income Tier", targetId: "income" },
  { label: "How I Approach Code & Markets", meta: "Interactive Playbook", targetId: "playbook" },
  { label: "Complete Profile / About Me", meta: "Full Bio Modal", action: "openBio" }
];

function clearHighlights() {
  document.querySelectorAll(".search-match").forEach((el) => el.classList.remove("search-match"));
}

if (searchInput && searchResultsBox) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    clearHighlights();

    if (!q) {
      searchResultsBox.hidden = true;
      searchResultsBox.innerHTML = "";
      return;
    }

    const matches = searchIndex.filter(
      (item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );

    if (!matches.length) {
      searchResultsBox.innerHTML = `<div class="search-item"><span>No matching topic found for "${q}"</span></div>`;
      searchResultsBox.hidden = false;
      return;
    }

    searchResultsBox.innerHTML = matches
      .map(
        (m, idx) => `
      <button type="button" class="search-item" data-idx="${idx}">
        <strong>${m.label}</strong>
        <span>${m.meta}</span>
      </button>
    `
      )
      .join("");
    searchResultsBox.hidden = false;

    searchResultsBox.querySelectorAll(".search-item[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = matches[Number(btn.dataset.idx)];
        searchResultsBox.hidden = true;
        if (picked.action === "openBio") {
          openBioPageModal();
          return;
        }
        const sec = document.getElementById(picked.targetId);
        if (sec) {
          sec.scrollIntoView({ behavior: "smooth" });
          sec.classList.add("search-match");
          setTimeout(() => sec.classList.remove("search-match"), 1800);
        }
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      searchResultsBox.hidden = true;
    }
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearHighlights();
    if (searchResultsBox) searchResultsBox.hidden = true;
    searchInput.focus();
  });
}

if (focusSearchBtn && searchInput) {
  focusSearchBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => searchInput.focus(), 250);
  });
}

// 6. Full "About Me" Page Modal (Opens on Button Tap)
const bioModal = document.getElementById("bioModal");
const bioModalBody = document.getElementById("bioModalBody");
const closeBioModalBtn = document.getElementById("closeBioModalBtn");

const fullAboutProfile = {
  identity:
    "I’m Nikhil Patel (Patel Sahab) from the Kampel / Pipalda area of Indore, currently studying in Class 11th (PCM). I value clarity, self-reliance, and steady execution over empty talk.",
  qualities: [
    "Front-end web development with HTML, CSS, and JavaScript",
    "Active trading mindset focused on charts and discipline",
    "Leading the 6-member Grid6 web team and teaching basics",
    "Balancing PCM academics with real-world commercial exposure"
  ],
  incomeSet: [
    `Daily Income: ${formatINR(incomePreset.daily)}`,
    `Monthly Income: ${formatINR(incomePreset.monthly)}`,
    `Yearly / Annual Income: ${formatINR(incomePreset.annual)}`
  ],
  vibe:
    "Focused when building or reading charts, grounded in everyday Indore & family roots, and relaxed with calm tracks like 'Tum Se Hi' or time outdoors."
};

function openBioPageModal() {
  if (!bioModal || !bioModalBody) return;
  bioModalBody.innerHTML = `
    <div class="modal-cards-grid">
      <div class="modal-info-card">
        <h3>Who I Am</h3>
        <p>${fullAboutProfile.identity}</p>
      </div>

      <div class="modal-info-card">
        <h3>Income Summary (Pre-Set)</h3>
        <ul>
          ${fullAboutProfile.incomeSet.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-info-card">
        <h3>Core Qualities</h3>
        <ul>
          ${fullAboutProfile.qualities.map((q) => `<li>${q}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-info-card">
        <h3>Mindset &amp; Everyday Rhythm</h3>
        <p>${fullAboutProfile.vibe}</p>
      </div>
    </div>
  `;
  bioModal.classList.add("open");
  bioModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeBioPageModal() {
  if (!bioModal) return;
  bioModal.classList.remove("open");
  bioModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-bio-page").forEach((btn) => {
  btn.addEventListener("click", openBioPageModal);
});

if (closeBioModalBtn) closeBioModalBtn.addEventListener("click", closeBioPageModal);
if (bioModal) {
  bioModal.addEventListener("click", (e) => {
    if (e.target === bioModal) closeBioPageModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeBioPageModal();
});

const yearNode = document.getElementById("currentYear");
if (yearNode) yearNode.textContent = new Date().getFullYear();
