const schema = [
  {
    id: "identity",
    title: "Identity",
    titleHi: "पहचान",
    fields: [
      {
        key: "fullName",
        label: "Full name",
        labelHi: "पूरा नाम",
        type: "text",
        placeholder: "Ada Lovelace",
      },
      {
        key: "role",
        label: "Professional title",
        labelHi: "पेशेवर शीर्षक",
        type: "text",
        placeholder: "Computing Pioneer",
      },
      {
        key: "summary",
        label: "Summary",
        labelHi: "सारांश",
        type: "textarea",
        placeholder: "2-3 sentence professional snapshot",
        rows: 3,
      },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    titleHi: "संपर्क",
    fields: [
      {
        key: "email",
        label: "Email",
        labelHi: "ईमेल",
        type: "email",
        placeholder: "ada@example.com",
      },
      {
        key: "phone",
        label: "Phone",
        labelHi: "फ़ोन",
        type: "tel",
        placeholder: "+1 555 0100",
      },
      {
        key: "location",
        label: "Location",
        labelHi: "स्थान",
        type: "text",
        placeholder: "London, UK",
      },
      {
        key: "website",
        label: "Portfolio / Website",
        labelHi: "पोर्टफोलियो / वेबसाइट",
        type: "url",
        placeholder: "https://",
      },
    ],
  },
  {
    id: "skills",
    title: "Skills",
    titleHi: "कौशल",
    fields: [
      {
        key: "skills",
        label: "Key skills (comma separated)",
        labelHi: "मुख्य कौशल (कॉमा से अलग)",
        type: "text",
        placeholder: "Systems design, Data viz, Leadership",
      },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    titleHi: "अनुभव",
    repeatable: true,
    fields: [
      { key: "company", label: "Company", labelHi: "कंपनी", type: "text" },
      { key: "title", label: "Role", labelHi: "भूमिका", type: "text" },
      {
        key: "period",
        label: "Period",
        labelHi: "अवधि",
        type: "text",
        placeholder: "2022 - Present",
      },
      {
        key: "highlights",
        label: "Highlights (bullet per line)",
        labelHi: "हाइलाइट्स (प्रति लाइन बुलेट)",
        type: "textarea",
        rows: 3,
      },
    ],
  },
  {
    id: "education",
    title: "Education",
    titleHi: "शिक्षा",
    repeatable: true,
    fields: [
      { key: "school", label: "Institution", labelHi: "संस्थान", type: "text" },
      { key: "degree", label: "Degree", labelHi: "डिग्री", type: "text" },
      { key: "period", label: "Period", labelHi: "अवधि", type: "text" },
      {
        key: "details",
        label: "Details",
        labelHi: "विवरण",
        type: "textarea",
        rows: 2,
      },
    ],
  },
];

const templates = {
  minimal: {
    label: "Minimal",
    className: "template-minimal",
    render: (data) => {
      const sections = {
        summary: drawTextSection(
          t("sections.summary"),
          data.summary || defaultSummary(),
          "summary",
        ),
        experience: drawListSection(
          t("sections.experience"),
          data.experience,
          (item) => `
            <div class="mb-3">
              <div class="fw-bold">${item.title || "Role"}</div>
              <div>${item.company || "Company"}</div>
              <div class="text-muted small">${item.period || "Timeline"}</div>
              ${drawHighlights(item.highlights)}
            </div>
        `,
          "experience",
        ),
        education: drawListSection(
          t("sections.education"),
          data.education,
          (item) => `
            <div class="mb-3">
              <div class="fw-bold">${item.degree || "Degree"}</div>
              <div>${item.school || "School"}</div>
              <div class="text-muted small">${item.period || "Timeline"}</div>
              <p>${item.details || ""}</p>
            </div>
        `,
          "education",
        ),
        skills: drawSkills(data.skillsArray, "skills"),
      };

      return `
        ${renderHeader(data)}
        ${renderOrderedSections(sections)}
      `;
    },
  },
  card: {
    label: "Card",
    className: "template-card",
    render: (data) => {
      const sections = {
        summary: drawTextSection(
          t("sections.about"),
          data.summary || defaultSummary(),
          "summary",
        ),
        experience: drawCustomSection(
          t("sections.experience"),
          drawCardList(
            data.experience,
            (item) => `
              <div>
                <div class="fw-semibold">${item.title || "Role"}</div>
                <div class="text-muted small">${item.company || "Company"} · ${
                  item.period || "Timeline"
                }</div>
                ${drawHighlights(item.highlights)}
              </div>
          `,
          ),
          "experience",
        ),
        education: drawCustomSection(
          t("sections.education"),
          drawCardList(
            data.education,
            (item) => `
              <div>
                <div class="fw-semibold">${item.degree || "Degree"}</div>
                <div class="text-muted small">${item.school || "School"} · ${
                  item.period || "Timeline"
                }</div>
                <p class="mb-0">${item.details || ""}</p>
              </div>
          `,
          ),
          "education",
        ),
        skills: drawSkills(data.skillsArray, "skills"),
      };

      return `
        ${renderHeader(data, { useBadges: true, lead: true })}
        ${renderOrderedSections(sections)}
      `;
    },
  },
  timeline: {
    label: "Timeline",
    className: "template-timeline",
    render: (data) => {
      const sections = {
        summary: drawTextSection(
          t("sections.profile"),
          data.summary || defaultSummary(),
          "summary",
        ),
        experience: drawListSection(
          t("sections.experience"),
          data.experience,
          (item) => `
            <div class="mb-3">
              <div class="fw-bold">${item.title || "Role"}</div>
              <div>${item.company || "Company"}</div>
              <div class="text-muted small">${item.period || "Timeline"}</div>
              ${drawHighlights(item.highlights)}
            </div>
        `,
          "experience",
        ),
        education: drawListSection(
          t("sections.education"),
          data.education,
          (item) => `
            <div class="mb-3">
              <div class="fw-bold">${item.degree || "Degree"}</div>
              <div>${item.school || "School"}</div>
              <div class="text-muted small">${item.period || "Timeline"}</div>
              <p>${item.details || ""}</p>
            </div>
        `,
          "education",
        ),
        skills: drawSkills(data.skillsArray, "skills"),
      };

      return `
        ${renderHeader(data)}
        ${renderOrderedSections(sections)}
      `;
    },
  },
};

const DEFAULT_SECTION_ORDER = ["summary", "experience", "education", "skills"];

const state = {
  data: {},
  templateKey: "minimal",
  sectionOrder: DEFAULT_SECTION_ORDER.slice(),
  showMissing: false,
  compactMode: false,
  lang: "en",
  resumeStyles: {
    accent: "#e9b414",
    heading: "#2d2100",
    text: "#3d4751",
    font: "Outfit",
  },
  photoDataUrl: "",
  visibleSections: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
  },
};

const I18N = {
  en: {
    editorTitle: "Build Your Resume",
    editorSubtitle:
      "Fill in the details below to generate your professional resume.",
    visibility: "Section Visibility",
    suggestionsTitle: "Writing Suggestions",
    suggestionsHint: "Live tips",
    previewFooter: "Preview uses A4 aspect ratio scale.",
    labels: {
      template: "Template Style",
      photo: "Photo",
      font: "Font",
      colors: "Colors",
      accent: "Accent",
      heading: "Heading",
      text: "Text",
    },
    buttons: {
      check: "Check Fields",
      hideMissing: "Hide Missing",
      undo: "Undo",
      redo: "Redo",
      sample: "Sample Data",
      dark: "Dark Mode",
      light: "Light Mode",
      downloadPdf: "Download PDF",
      downloadDocx: "Download DOCX",
      onePage: "One-page Fit",
      ats: "ATS Score",
    },
    sections: {
      identity: "Identity",
      contact: "Contact",
      summary: "Summary",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      about: "About",
      profile: "Profile",
    },
    metrics: {
      words: "words",
      chars: "chars",
    },
  },
  hi: {
    editorTitle: "अपना रिज़्यूमे बनाएं",
    editorSubtitle:
      "नीचे विवरण भरें और अपना पेशेवर रिज़्यूमे तैयार करें।",
    visibility: "सेक्शन दृश्यता",
    suggestionsTitle: "लेखन सुझाव",
    suggestionsHint: "लाइव टिप्स",
    previewFooter: "प्रीव्यू A4 अनुपात स्केल का उपयोग करता है।",
    labels: {
      template: "टेम्पलेट स्टाइल",
      photo: "फोटो",
      font: "फ़ॉन्ट",
      colors: "रंग",
      accent: "एक्सेंट",
      heading: "शीर्षक",
      text: "टेक्स्ट",
    },
    buttons: {
      check: "फ़ील्ड जांचें",
      hideMissing: "मिसिंग छुपाएं",
      undo: "पूर्ववत",
      redo: "दोहराएं",
      sample: "नमूना डेटा",
      dark: "डार्क मोड",
      light: "लाइट मोड",
      downloadPdf: "PDF डाउनलोड करें",
      downloadDocx: "DOCX डाउनलोड करें",
      onePage: "एक पेज फिट",
      ats: "ATS स्कोर",
    },
    sections: {
      identity: "पहचान",
      contact: "संपर्क",
      summary: "सारांश",
      experience: "अनुभव",
      education: "शिक्षा",
      skills: "कौशल",
      about: "परिचय",
      profile: "प्रोफ़ाइल",
    },
    metrics: {
      words: "शब्द",
      chars: "अक्षर",
    },
  },
};

function t(path) {
  const parts = path.split(".");
  let ref = I18N[state.lang] || I18N.en;
  for (const part of parts) {
    ref = ref?.[part];
  }
  return ref ?? path;
}

// Styles injected into the PDF export
const EXPORT_STYLES = `
  body { font-family: "Inter", sans-serif; margin: 0; padding: 40px; color: var(--resume-text); background: white; }
  .resume-preview { padding: 44px 40px; box-sizing: border-box; font-family: var(--resume-font), "Inter", sans-serif; }
  .resume-section { position: relative; padding-right: 24px; }
  .section-handle { display: none; }
  h1 { font-size: 2.5rem; margin-bottom: 0.5rem; font-weight: 800; color: var(--resume-heading); }
  h2 { font-size: 1.1rem; letter-spacing: 0.05em; text-transform: uppercase; color: var(--resume-accent); margin-top: 2rem; border-bottom: 2px solid #ecfdf5; padding-bottom: 0.5rem; font-weight: 700; }
  p { line-height: 1.6; color: var(--resume-text); margin-bottom: 1rem; }
  ul { padding-left: 1.25rem; }
  .text-muted { color: #64748b; }
  .badge { background: #f3f4f6; color: #374151; padding: 4px 8px; border-radius: 99px; display: inline-block; font-size: 0.8em; margin-right: 4px; }
  .badge-skill { background: #ecfdf5; color: var(--resume-accent); }
  .resume-header { display: flex; align-items: center; gap: 16px; }
  .resume-avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 2px solid var(--resume-accent); }
  .template-card .card-item { border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
  .template-timeline .resume-section { padding-left: 18px; border-left: 2px solid #e2e8f0; margin-left: 4px; }
  .template-timeline .resume-section::before { content: ""; position: absolute; left: -7px; top: 14px; width: 10px; height: 10px; border-radius: 50%; background: var(--resume-accent); box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.15); }
`;

const form = document.getElementById("resumeForm");
const preview = document.getElementById("resumePreview");
const templateSelect = document.getElementById("templateSelect");
const downloadBtn = document.getElementById("downloadBtn");
const docxBtn = document.getElementById("docxBtn");
const resetBtn = document.getElementById("resetBtn");
const themeToggle = document.getElementById("themeToggle");
const checkBtn = document.getElementById("checkBtn");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const sampleBtn = document.getElementById("sampleBtn");
const langSelect = document.getElementById("langSelect");
const fontSelect = document.getElementById("fontSelect");
const accentColor = document.getElementById("accentColor");
const headingColor = document.getElementById("headingColor");
const textColor = document.getElementById("textColor");
const photoInput = document.getElementById("photoInput");
const fitToggle = document.getElementById("fitToggle");
const suggestionsList = document.getElementById("suggestionsList");
const visibilityControls = document.getElementById("visibilityControls");
const editorTitle = document.getElementById("editorTitle");
const editorSubtitle = document.getElementById("editorSubtitle");
const visibilityLabel = document.getElementById("visibilityLabel");
const suggestionsTitle = document.getElementById("suggestionsTitle");
const suggestionsHint = document.getElementById("suggestionsHint");
const previewFooterText = document.getElementById("previewFooterText");
const templateLabel = document.getElementById("templateLabel");
const photoLabel = document.getElementById("photoLabel");
const fontLabel = document.getElementById("fontLabel");
const colorsLabel = document.getElementById("colorsLabel");
const accentLabel = document.getElementById("accentLabel");
const headingLabel = document.getElementById("headingLabel");
const textLabel = document.getElementById("textLabel");
const atsBtn = document.getElementById("atsBtn");
const atsLabel = document.getElementById("atsLabel");
const atsScoreDisplay = document.getElementById("atsScore");
const atsModal = document.getElementById("atsModal");
const closeModal = document.getElementById("closeModal");
const modalScoreDisplay = document.getElementById("modalScoreDisplay");
const circleProgress = document.querySelector(".circle-progress");
const atsFeedback = document.getElementById("atsFeedback");
const templateCount = document.getElementById("templateCount");
const sectionCount = document.getElementById("sectionCount");
const fieldProgress = document.getElementById("fieldProgress");
const sectionNav = document.getElementById("sectionNav");
const liveMeta = document.getElementById("liveMeta");
const previewStage = document.querySelector(".preview-stage");
const previewBgButtons = document.querySelectorAll("[data-preview-bg]");

const collections = {};
const navButtons = new Map();
let sectionObserver;
let dragHandlersAttached = false;
const historyStack = [];
let historyIndex = -1;
let historyTimer;

startApp();

function startApp() {
  state.sectionOrder = normalizeSectionOrder(state.sectionOrder);
  setupTemplates();
  buildForm();
  bindUI();
  if (langSelect) langSelect.value = state.lang;
  applyResumeStyles();
  applyLanguage();
  buildVisibilityControls();

  // Set default preview background
  setPreviewBg("plain");

  drawPreview();
  refreshStats();
  pushHistory();
}

function setupTemplates() {
  templateSelect.innerHTML = "";

  Object.entries(templates).forEach(([key, template]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = template.label;
    templateSelect.appendChild(option);
  });

  templateSelect.value = state.templateKey;
  templateSelect.addEventListener("change", (e) => {
    state.templateKey = e.target.value;
    drawPreview();
    scheduleHistory();
  });
}

function buildForm() {
  sectionObserver = new IntersectionObserver(watchSections, {
    root: document.querySelector("#editorPanel"),
    threshold: 0.1,
  });

  schema.forEach((section) => {
    const wrapper = document.createElement("section");
    wrapper.className = "form-section";
    wrapper.dataset.section = section.id;
    wrapper.id = section.id;

    const heading = document.createElement("div");
    heading.className = "form-section-title";
    heading.dataset.titleEn = section.title;
    heading.dataset.titleHi = section.titleHi || section.title;
    heading.textContent = state.lang === "hi" ? heading.dataset.titleHi : heading.dataset.titleEn;

    const counter = document.createElement("span");
    counter.className = "section-counter";
    counter.dataset.section = section.id;
    counter.textContent = "0 words · 0 chars";
    heading.appendChild(counter);
    wrapper.appendChild(heading);

    if (section.repeatable) {
      const collection = document.createElement("div");
      collection.className = "group-collection";
      collection.dataset.collection = section.id;
      collections[section.id] = collection;
      wrapper.appendChild(collection);

      const controls = document.createElement("div");
      controls.className = "repeater-controls";
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-outline";
      addBtn.textContent = `Add ${section.title}`;
      addBtn.addEventListener("click", () => addRepeater(section, collection));
      controls.appendChild(addBtn);
      wrapper.appendChild(controls);

      addRepeater(section, collection);
    } else {
      const sectionBody = document.createElement("div");
      sectionBody.className = "form-body";
      section.fields.forEach((field) => {
        sectionBody.appendChild(buildField(section, field));
      });
      wrapper.appendChild(sectionBody);
    }

    form.appendChild(wrapper);
    addSectionLink(section);
    sectionObserver.observe(wrapper);
  });
}

function buildField(section, field, index = null) {
  const fieldId =
    index !== null
      ? `${section.id}-${field.key}-${index}`
      : `${section.id}-${field.key}`;
  const container = document.createElement("div");
  container.className = "form-group";

  const label = document.createElement("label");
  label.className = "form-label";
  label.htmlFor = fieldId;
  label.dataset.labelEn = field.label;
  label.dataset.labelHi = field.labelHi || field.label;
  label.textContent = state.lang === "hi" ? label.dataset.labelHi : label.dataset.labelEn;

  let input;
  if (field.type === "textarea") {
    input = document.createElement("textarea");
    input.rows = field.rows || 4;
    input.className = "form-control";
  } else {
    input = document.createElement("input");
    input.type = field.type;
    input.className = "form-control";
  }
  input.spellcheck = field.type === "text" || field.type === "textarea";
  input.placeholder = field.placeholder || "";
  input.id = fieldId;
  input.dataset.section = section.id;
  input.dataset.key = field.key;
  if (index !== null) {
    input.dataset.index = index;
  }
  input.addEventListener("input", handleInput);

  container.appendChild(label);
  container.appendChild(input);
  return container;
}

function handleInput(event) {
  const { section, key, index } = event.target.dataset;
  const value = event.target.value;

  if (isRepeater(section)) {
    const idx = Number(index);
    state.data[section] = state.data[section] || [];
    state.data[section][idx] = state.data[section][idx] || {};
    state.data[section][idx][key] = value;
  } else {
    state.data[key] = value;
  }
  drawPreview();
  updateMissingHighlights();
  scheduleHistory();
  refreshStats();
}

function isRepeater(sectionId) {
  return schema.find((section) => section.id === sectionId)?.repeatable;
}

function addRepeater(section, collection) {
  const index = collection.childElementCount;
  const card = document.createElement("div");
  card.className = "repeater-card";
  card.dataset.index = index;

  section.fields.forEach((field) => {
    card.appendChild(buildField(section, field, index));
  });

  if (index > 0) {
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-close";
    removeBtn.innerHTML = "&times;"; // Close symbol
    removeBtn.title = "Remove Item";
    removeBtn.style.position = "absolute";
    removeBtn.style.top = "8px";
    removeBtn.style.right = "8px";

    removeBtn.addEventListener("click", () => removeRepeater(section.id, card));
    card.appendChild(removeBtn);
  }

  collection.appendChild(card);
}

function removeRepeater(sectionId, card) {
  const collection = card.parentElement;
  collection.removeChild(card);
  // Re-index remaining items to ensure consistent state
  Array.from(collection.children).forEach((child, idx) => {
    child.dataset.index = idx;
    child.querySelectorAll("[data-index]").forEach((input) => {
      input.dataset.index = idx;
    });
  });
  if (state.data[sectionId]) {
    state.data[sectionId].splice(Number(card.dataset.index), 1);
  }
  drawPreview();
  refreshStats();
  scheduleHistory();
}

function drawPreview() {
  const template = templates[state.templateKey];
  const prepared = prepareData();
  preview.className = `resume-preview ${template.className}`;
  preview.innerHTML = template.render(prepared);
  applyCompactMode();
  enableSectionDrag();
  refreshMeta();
}

function prepareData() {
  const payload = { ...state.data };
  payload.skillsArray = (payload.skills || "")
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  payload.experience = (payload.experience || []).map((item = {}) => ({
    ...item,
    highlights: (item.highlights || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  }));

  payload.education = (payload.education || []).map((item = {}) => ({
    ...item,
  }));

  return payload;
}

function wrapSection(key, inner) {
  if (!inner) return "";
  return `
    <section class="resume-section" data-section="${key}" draggable="true">
      <span class="section-handle" aria-hidden="true">::</span>
      ${inner}
    </section>
  `;
}

function renderHeader(data, options = {}) {
  const { useBadges = false, lead = false } = options;
  const avatar = state.photoDataUrl
    ? `<img class="resume-avatar" src="${state.photoDataUrl}" alt="Profile photo" />`
    : "";
  const contacts = cleanValues([
    data.email,
    data.phone,
    data.location,
    data.website,
  ]);
  const contactMarkup = useBadges
    ? `<div style="margin-top: 1rem;">${drawBadges(contacts)}</div>`
    : `<p>${joinValues(contacts, " · ")}</p>`;
  const roleClass = lead ? "lead mb-2" : "text-muted";

  return `
    <header class="resume-header">
      ${avatar}
      <div>
        <h1>${data.fullName || "Your Name"}</h1>
        <p class="${roleClass}">${data.role || "Title"}</p>
        ${contactMarkup}
      </div>
    </header>
  `;
}

function renderOrderedSections(sectionMap) {
  const order = state.sectionOrder?.length
    ? state.sectionOrder
    : Object.keys(sectionMap);
  return order
    .map((key) => (state.visibleSections?.[key] ? sectionMap[key] : ""))
    .filter(Boolean)
    .join("");
}

function drawListSection(title, items = [], renderer, key) {
  if (!items.length) return "";
  const inner = `
    <h2>${title}</h2>
    ${items.map(renderer).join("")}
  `;
  return key ? wrapSection(key, inner) : `<section>${inner}</section>`;
}

function drawTextSection(title, text, key) {
  const inner = `
    <h2>${title}</h2>
    <p>${text}</p>
  `;
  return key ? wrapSection(key, inner) : `<section>${inner}</section>`;
}

function drawCustomSection(title, content, key) {
  if (!content) return "";
  const inner = `
    <h2>${title}</h2>
    ${content}
  `;
  return key ? wrapSection(key, inner) : `<section>${inner}</section>`;
}

function drawCardList(items = [], renderer) {
  if (!items.length)
    return `<p class="text-muted">Add entries in the form.</p>`;
  return items
    .map(
      (item) => `
      <div class="card-item">
        ${renderer(item)}
      </div>
    `,
    )
    .join("");
}

function drawHighlights(highlights = []) {
  const filtered = (Array.isArray(highlights) ? highlights : [])
    .map((line) => line.trim())
    .filter(Boolean);
  if (!filtered.length) return "";
  return `
    <ul>
      ${filtered.map((line) => `<li>${line}</li>`).join("")}
    </ul>
  `;
}

function drawSkills(skills = [], key) {
  if (!skills?.length) return "";
  const inner = `
    <h2>${t("sections.skills")}</h2>
    <div style="display: flex; flex-wrap: wrap;">
      ${skills
        .map((skill) => `<span class="badge badge-skill">${skill}</span>`)
        .join("")}
    </div>
  `;
  return key ? wrapSection(key, inner) : `<section>${inner}</section>`;
}

function normalizeSectionOrder(order = []) {
  const unique = order.filter((key, idx) => order.indexOf(key) === idx);
  const missing = DEFAULT_SECTION_ORDER.filter((key) => !unique.includes(key));
  return unique.concat(missing);
}

function enableSectionDrag() {
  if (!preview) return;
  preview.classList.add("is-reordering");
  const sections = preview.querySelectorAll("[data-section]");
  sections.forEach((section) => {
    section.addEventListener("dragstart", handleDragStart);
    section.addEventListener("dragend", handleDragEnd);
  });

  if (!dragHandlersAttached) {
    preview.addEventListener("dragover", handleDragOver);
    preview.addEventListener("drop", handleDrop);
    dragHandlersAttached = true;
  }
}

function handleDragStart(event) {
  const section = event.currentTarget;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", section.dataset.section || "");
  section.classList.add("dragging");
}

function handleDragEnd(event) {
  event.currentTarget.classList.remove("dragging");
}

function handleDragOver(event) {
  event.preventDefault();
  const dragging = preview.querySelector(".dragging");
  const target = event.target.closest("[data-section]");
  if (!dragging || !target || dragging === target) return;

  const rect = target.getBoundingClientRect();
  const shouldInsertAfter = event.clientY > rect.top + rect.height / 2;
  preview.insertBefore(dragging, shouldInsertAfter ? target.nextSibling : target);
}

function handleDrop(event) {
  event.preventDefault();
  syncSectionOrderFromDOM();
  drawPreview();
  scheduleHistory();
}

function syncSectionOrderFromDOM() {
  const order = Array.from(preview.querySelectorAll("[data-section]")).map(
    (section) => section.dataset.section,
  );
  state.sectionOrder = normalizeSectionOrder(order);
}

function updateMissingHighlights() {
  const required = {
    identity: ["fullName", "role", "summary"],
    contact: ["email", "phone", "location"],
    skills: ["skills"],
    experience: ["company", "title", "period"],
    education: ["school", "degree", "period"],
  };

  form
    .querySelectorAll("input[data-key], textarea[data-key]")
    .forEach((input) => {
      input.classList.remove("is-missing");
      if (!state.showMissing) return;
      const { section, key, index } = input.dataset;
      const requiredKeys = required[section] || [];
      if (!requiredKeys.includes(key)) return;
      let value = "";
      if (isRepeater(section)) {
        const idx = Number(index);
        value = state.data[section]?.[idx]?.[key] || "";
      } else {
        value = state.data[key] || "";
      }
      if (!value.trim()) {
        input.classList.add("is-missing");
      }
    });
}

function getSnapshot() {
  return {
    data: JSON.parse(JSON.stringify(state.data || {})),
    templateKey: state.templateKey,
    sectionOrder: state.sectionOrder.slice(),
    visibleSections: { ...state.visibleSections },
    compactMode: state.compactMode,
    resumeStyles: { ...state.resumeStyles },
    photoDataUrl: state.photoDataUrl,
    lang: state.lang,
  };
}

function applySnapshot(snapshot) {
  state.data = snapshot.data || {};
  state.templateKey = snapshot.templateKey || "minimal";
  state.sectionOrder = normalizeSectionOrder(
    snapshot.sectionOrder || DEFAULT_SECTION_ORDER,
  );
  state.visibleSections = { ...state.visibleSections, ...snapshot.visibleSections };
  state.compactMode = Boolean(snapshot.compactMode);
  state.resumeStyles = { ...state.resumeStyles, ...snapshot.resumeStyles };
  state.photoDataUrl = snapshot.photoDataUrl || "";
  state.lang = snapshot.lang || state.lang;

  if (templateSelect) templateSelect.value = state.templateKey;
  if (fontSelect) fontSelect.value = state.resumeStyles.font;
  if (accentColor) accentColor.value = state.resumeStyles.accent;
  if (headingColor) headingColor.value = state.resumeStyles.heading;
  if (textColor) textColor.value = state.resumeStyles.text;
  if (langSelect) langSelect.value = state.lang;

  syncRepeatersFromData();
  setFormValuesFromState();
  applyResumeStyles();
  applyCompactMode();
  buildVisibilityControls();
  applyLanguage();
  drawPreview();
  refreshStats();
  updateMissingHighlights();
  updateHistoryButtons();
}

function pushHistory() {
  const snapshot = getSnapshot();
  if (historyIndex < historyStack.length - 1) {
    historyStack.splice(historyIndex + 1);
  }
  historyStack.push(snapshot);
  if (historyStack.length > 50) {
    historyStack.shift();
  } else {
    historyIndex += 1;
  }
  updateHistoryButtons();
}

function scheduleHistory() {
  clearTimeout(historyTimer);
  historyTimer = setTimeout(() => {
    pushHistory();
  }, 300);
}

function undo() {
  if (historyIndex <= 0) return;
  historyIndex -= 1;
  applySnapshot(historyStack[historyIndex]);
}

function redo() {
  if (historyIndex >= historyStack.length - 1) return;
  historyIndex += 1;
  applySnapshot(historyStack[historyIndex]);
}

function updateHistoryButtons() {
  if (undoBtn) undoBtn.disabled = historyIndex <= 0;
  if (redoBtn) redoBtn.disabled = historyIndex >= historyStack.length - 1;
}

function applyLanguage() {
  if (editorTitle) editorTitle.textContent = t("editorTitle");
  if (editorSubtitle) editorSubtitle.textContent = t("editorSubtitle");
  if (visibilityLabel) visibilityLabel.textContent = t("visibility");
  if (suggestionsTitle) suggestionsTitle.textContent = t("suggestionsTitle");
  if (suggestionsHint) suggestionsHint.textContent = t("suggestionsHint");
  if (previewFooterText) previewFooterText.textContent = t("previewFooter");
  if (templateLabel) templateLabel.textContent = t("labels.template");
  if (photoLabel) photoLabel.textContent = t("labels.photo");
  if (fontLabel) fontLabel.textContent = t("labels.font");
  if (colorsLabel) colorsLabel.textContent = t("labels.colors");
  if (accentLabel) accentLabel.textContent = t("labels.accent");
  if (headingLabel) headingLabel.textContent = t("labels.heading");
  if (textLabel) textLabel.textContent = t("labels.text");

  if (checkBtn)
    checkBtn.textContent = state.showMissing
      ? t("buttons.hideMissing")
      : t("buttons.check");
  if (undoBtn) undoBtn.textContent = t("buttons.undo");
  if (redoBtn) redoBtn.textContent = t("buttons.redo");
  if (sampleBtn) sampleBtn.textContent = t("buttons.sample");
  if (themeToggle)
    themeToggle.textContent =
      document.body.dataset.theme === "dark"
        ? t("buttons.light")
        : t("buttons.dark");
  if (downloadBtn) downloadBtn.textContent = t("buttons.downloadPdf");
  if (docxBtn) docxBtn.textContent = t("buttons.downloadDocx");
  if (fitToggle) fitToggle.textContent = t("buttons.onePage");
  if (atsLabel) atsLabel.textContent = t("buttons.ats");

  document.querySelectorAll(".form-section-title").forEach((title) => {
    const nextText = state.lang === "hi" ? title.dataset.titleHi : title.dataset.titleEn;
    if (nextText) {
      const counter = title.querySelector(".section-counter");
      title.textContent = nextText;
      if (counter) title.appendChild(counter);
    }
  });

  document.querySelectorAll(".form-label").forEach((label) => {
    const nextText = state.lang === "hi" ? label.dataset.labelHi : label.dataset.labelEn;
    if (nextText) label.textContent = nextText;
  });

  navButtons.forEach((button) => {
    const key = button.dataset.sectionKey;
    if (key) button.textContent = t(`sections.${key}`);
  });

  buildVisibilityControls();
  drawPreview();
  updateSectionCounters();
}

function applyResumeStyles() {
  const root = document.documentElement.style;
  root.setProperty("--resume-accent", state.resumeStyles.accent);
  root.setProperty("--resume-heading", state.resumeStyles.heading);
  root.setProperty("--resume-text", state.resumeStyles.text);
  root.setProperty("--resume-font", state.resumeStyles.font);
}

function applyCompactMode() {
  if (!preview) return;
  preview.classList.toggle("compact", state.compactMode);
  if (fitToggle) {
    fitToggle.classList.toggle("active", state.compactMode);
  }
}

function buildVisibilityControls() {
  if (!visibilityControls) return;
  visibilityControls.innerHTML = "";
  DEFAULT_SECTION_ORDER.forEach((key) => {
    const label = document.createElement("label");
    label.className = "visibility-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.visibleSections[key] !== false;
    checkbox.addEventListener("change", () => {
      state.visibleSections[key] = checkbox.checked;
      drawPreview();
      scheduleHistory();
    });
    const text = document.createElement("span");
    text.textContent = t(`sections.${key}`);
    label.appendChild(checkbox);
    label.appendChild(text);
    visibilityControls.appendChild(label);
  });
}

function syncRepeatersFromData() {
  Object.entries(collections).forEach(([sectionId, collection]) => {
    collection.innerHTML = "";
    const section = schema.find((s) => s.id === sectionId);
    const entries = state.data[sectionId] || [];
    const count = Math.max(entries.length, 1);
    for (let i = 0; i < count; i += 1) {
      addRepeater(section, collection);
    }
  });
}

function setFormValuesFromState() {
  form
    .querySelectorAll("input[data-key], textarea[data-key]")
    .forEach((input) => {
      const { section, key, index } = input.dataset;
      if (isRepeater(section)) {
        const idx = Number(index);
        input.value = state.data[section]?.[idx]?.[key] || "";
      } else {
        input.value = state.data[key] || "";
      }
    });
}

function getSectionText(sectionId) {
  if (sectionId === "identity") {
    return [state.data.fullName, state.data.role, state.data.summary]
      .filter(Boolean)
      .join(" ");
  }
  if (sectionId === "contact") {
    return [state.data.email, state.data.phone, state.data.location, state.data.website]
      .filter(Boolean)
      .join(" ");
  }
  if (sectionId === "skills") {
    return state.data.skills || "";
  }
  if (sectionId === "experience" || sectionId === "education") {
    const entries = state.data[sectionId] || [];
    return entries
      .map((entry) => Object.values(entry || {}).filter(Boolean).join(" "))
      .join(" ");
  }
  return "";
}

function updateSectionCounters() {
  document.querySelectorAll(".section-counter").forEach((counter) => {
    const sectionId = counter.dataset.section;
    const text = getSectionText(sectionId);
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    counter.textContent = `${words} ${t("metrics.words")} · ${chars} ${t(
      "metrics.chars",
    )}`;
  });
}

function collectAllText() {
  const parts = [];
  Object.values(state.data || {}).forEach((value) => {
    if (Array.isArray(value)) {
      value.forEach((entry) => {
        if (entry && typeof entry === "object") {
          parts.push(Object.values(entry).filter(Boolean).join(" "));
        }
      });
    } else if (typeof value === "string") {
      parts.push(value);
    }
  });
  return parts.join(" ").trim();
}

function updateSuggestions() {
  if (!suggestionsList) return;
  const suggestions = [];
  const allText = collectAllText();
  const summaryWords = (state.data.summary || "")
    .split(/\s+/)
    .filter(Boolean).length;

  if (summaryWords > 0 && summaryWords < 20) {
    suggestions.push(
      `Summary is short (${summaryWords} words). Aim for 20+ words.`,
    );
  }

  if (/\s{2,}/.test(allText)) {
    suggestions.push("Found extra spaces. Consider removing double spaces.");
  }

  if (/\b(\w+)\s+\1\b/i.test(allText)) {
    suggestions.push("Repeated word detected. Remove duplicates.");
  }

  const misspellings = {
    teh: "the",
    recieve: "receive",
    seperate: "separate",
    adress: "address",
    experiance: "experience",
    managment: "management",
    responsibilites: "responsibilities",
    acheived: "achieved",
  };
  const words = allText.toLowerCase().match(/\b[a-z]+\b/g) || [];
  const found = new Set();
  words.forEach((word) => {
    if (misspellings[word]) {
      found.add(`Possible typo: "${word}" → "${misspellings[word]}"`);
    }
  });
  suggestions.push(...found);

  if (!suggestions.length) {
    suggestionsList.innerHTML = `<div class="suggestion-item">All clear. Nice work.</div>`;
    return;
  }

  suggestionsList.innerHTML = suggestions
    .map((item) => `<div class="suggestion-item">${item}</div>`)
    .join("");
}

function drawBadges(items) {
  if (!items.length) return "";
  return items.map((item) => `<span class="badge">${item}</span>`).join("");
}

function joinValues(values, separator = " ") {
  return values.filter(Boolean).join(separator);
}

function cleanValues(values = []) {
  return values.filter(Boolean);
}

function defaultSummary() {
  return "Seasoned professional focused on measurable business value and elegant systems.";
}

function applySampleData() {
  state.data = {
    fullName: "Aarav Mehta",
    role: "Product Designer",
    summary:
      "Product designer with 6+ years of experience building user-focused SaaS platforms. Skilled in rapid prototyping, UX research, and cross-functional collaboration.",
    email: "aarav@example.com",
    phone: "+91 90000 12345",
    location: "Bengaluru, India",
    website: "https://portfolio.example.com",
    skills: "UX Research, Prototyping, Design Systems, Figma, Collaboration",
    experience: [
      {
        company: "BrightLabs",
        title: "Senior Product Designer",
        period: "2021 - Present",
        highlights:
          "Led redesign of onboarding flow, improving activation by 18%.\nBuilt a scalable design system used across 4 products.",
      },
      {
        company: "CloudNest",
        title: "Product Designer",
        period: "2018 - 2021",
        highlights:
          "Collaborated with PMs and engineers to launch 12+ features.\nConducted weekly user testing sessions.",
      },
    ],
    education: [
      {
        school: "National Institute of Design",
        degree: "B.Des in Interaction Design",
        period: "2014 - 2018",
        details: "Graduated with honors, focusing on human-centered design.",
      },
    ],
  };

  syncRepeatersFromData();
  setFormValuesFromState();
  drawPreview();
  refreshStats();
}

function bindUI() {
  if (sectionCount) {
    sectionCount.textContent = schema.length;
  }

  previewBgButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      // Toggle Active State
      previewBgButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      setPreviewBg(btn.dataset.previewBg);
    }),
  );
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }
  if (atsBtn) {
    atsBtn.addEventListener("click", openATSModal);
  }
  if (closeModal) {
    closeModal.addEventListener("click", () => atsModal.classList.add("hidden"));
  }
  window.addEventListener("click", (e) => {
    if (e.target === atsModal) {
      atsModal.classList.add("hidden");
    }
  });
  if (checkBtn) {
    checkBtn.addEventListener("click", () => {
      state.showMissing = !state.showMissing;
      checkBtn.textContent = state.showMissing
        ? t("buttons.hideMissing")
        : t("buttons.check");
      updateMissingHighlights();
      scheduleHistory();
    });
  }
  if (undoBtn) undoBtn.addEventListener("click", undo);
  if (redoBtn) redoBtn.addEventListener("click", redo);
  if (sampleBtn) {
    sampleBtn.addEventListener("click", () => {
      applySampleData();
      scheduleHistory();
    });
  }
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      state.lang = e.target.value;
      applyLanguage();
      refreshStats();
      scheduleHistory();
    });
  }
  if (fontSelect) {
    fontSelect.addEventListener("change", (e) => {
      state.resumeStyles.font = e.target.value;
      applyResumeStyles();
      drawPreview();
      scheduleHistory();
    });
  }
  if (accentColor) {
    accentColor.addEventListener("input", (e) => {
      state.resumeStyles.accent = e.target.value;
      applyResumeStyles();
      drawPreview();
    });
    accentColor.addEventListener("change", scheduleHistory);
  }
  if (headingColor) {
    headingColor.addEventListener("input", (e) => {
      state.resumeStyles.heading = e.target.value;
      applyResumeStyles();
      drawPreview();
    });
    headingColor.addEventListener("change", scheduleHistory);
  }
  if (textColor) {
    textColor.addEventListener("input", (e) => {
      state.resumeStyles.text = e.target.value;
      applyResumeStyles();
      drawPreview();
    });
    textColor.addEventListener("change", scheduleHistory);
  }
  if (photoInput) {
    photoInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.photoDataUrl = reader.result;
        drawPreview();
        scheduleHistory();
      };
      reader.readAsDataURL(file);
    });
  }
  if (fitToggle) {
    fitToggle.addEventListener("click", () => {
      state.compactMode = !state.compactMode;
      applyCompactMode();
      drawPreview();
      scheduleHistory();
    });
  }
  if (docxBtn) {
    docxBtn.addEventListener("click", saveDocx);
  }
}

function toggleTheme() {
  const isDark = document.body.dataset.theme === "dark";
  document.body.dataset.theme = isDark ? "" : "dark";
  themeToggle.textContent = isDark ? t("buttons.dark") : t("buttons.light");
}

function openATSModal() {
  atsModal.classList.remove("hidden");
  refreshATS();
}

function refreshATS() {
  const { score, feedback } = calculateATS(state.data);

  // Update Header Badge
  if (atsScoreDisplay) atsScoreDisplay.textContent = score;

  // Update Modal
  if (modalScoreDisplay) modalScoreDisplay.textContent = score;

  // Update Circle Progress
  if (circleProgress) {
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    circleProgress.style.strokeDashoffset = offset;

    // Color coding based on score
    if (score >= 80) circleProgress.style.stroke = "var(--brand-500)";
    else if (score >= 50)
      circleProgress.style.stroke = "#f59e0b"; // Amber
    else circleProgress.style.stroke = "#ef4444"; // Red
  }

  // Update Feedback List
  if (atsFeedback) {
    atsFeedback.innerHTML = feedback
      .map(
        (item) => `
      <div class="feedback-item ${item.type}">
        <div class="feedback-icon">${item.type === "success" ? "✓" : "!"}</div>
        <div>${item.msg}</div>
      </div>
    `,
      )
      .join("");
  }
}

function calculateATS(data) {
  let score = 0;
  const feedback = [];

  // 1. Contact Info (20 pts)
  let contactScore = 0;
  if (data.email) contactScore += 5;
  if (data.phone) contactScore += 5;
  if (data.location) contactScore += 5;
  if (data.website) contactScore += 5;

  score += contactScore;
  if (contactScore === 20)
    feedback.push({ type: "success", msg: "Contact information is complete." });
  else
    feedback.push({
      type: "warning",
      msg: "Add email, phone, location, and website for better reachability.",
    });

  // 2. Summary (15 pts)
  const summaryLen = (data.summary || "").split(/\s+/).filter(Boolean).length;
  if (summaryLen >= 20) {
    score += 15;
    feedback.push({ type: "success", msg: "Summary is of good length." });
  } else {
    feedback.push({
      type: "warning",
      msg: `Summary is too short (${summaryLen}/20 words recommended).`,
    });
  }

  // 3. Experience (35 pts)
  const exp = data.experience || [];
  if (exp.length >= 1) {
    score += 15;
    const hasBullets = exp.some(
      (e) =>
        (e.highlights || "").includes("•") ||
        (e.highlights || "").includes("-"),
    );
    const hasKeywords = exp.some((e) =>
      /managed|led|created|developed|designed|increased/i.test(
        e.highlights || "",
      ),
    );

    if (
      hasBullets ||
      (data.experience || []).some((x) => (x.highlights || "").includes("\n"))
    ) {
      score += 10;
      feedback.push({
        type: "success",
        msg: "Experience uses detailed formatting.",
      });
    } else {
      feedback.push({
        type: "warning",
        msg: "Use bullet points in experience highlights.",
      });
    }

    if (hasKeywords) {
      score += 10;
      feedback.push({ type: "success", msg: "Strong action verbs found." });
    } else {
      feedback.push({
        type: "warning",
        msg: "Use varied action verbs (e.g., Led, Created, Managed).",
      });
    }
  } else {
    feedback.push({
      type: "warning",
      msg: "Add at least one work experience entry.",
    });
  }

  // 4. Skills (20 pts)
  const skillsLen = (data.skills || "").split(",").filter(Boolean).length;
  if (skillsLen >= 5) {
    score += 20;
    feedback.push({ type: "success", msg: "Good number of skills listed." });
  } else {
    score += skillsLen * 4;
    feedback.push({
      type: "warning",
      msg: `Add more skills (Goal: 5+, Current: ${skillsLen}).`,
    });
  }

  // 5. Education (10 pts)
  if ((data.education || []).length > 0) {
    score += 10;
    feedback.push({ type: "success", msg: "Education section present." });
  } else {
    feedback.push({ type: "warning", msg: "Add education details." });
  }

  return { score: Math.min(100, score), feedback };
}

function addSectionLink(section) {
  if (!sectionNav) return;
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.sectionKey = section.id;
  button.textContent = t(`sections.${section.id}`) || section.title;
  button.addEventListener("click", () => {
    document.getElementById(section.id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
  sectionNav.appendChild(button);
  navButtons.set(section.id, button);
}

function watchSections(entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveSection(entry.target.id);
    }
  });
}

function setActiveSection(sectionId) {
  navButtons.forEach((button, id) => {
    button.classList.toggle("active", id === sectionId);
  });
}

function setPreviewBg(mode) {
  if (!previewStage) return;
  previewStage.classList.remove("grid");
  if (mode === "grid") {
    previewStage.classList.add("grid");
  }
}

function refreshStats() {
  const filled = countFilled();
  /* 
     Logic: e.g. total possible fields vs filled. 
     For now we just count raw filled inputs relative to an arbitrary 'good' number or total inputs.
  */
  const totalInputs = form.querySelectorAll("input, textarea").length;
  const percentage =
    totalInputs > 0 ? Math.round((filled / totalInputs) * 100) : 0;

  if (fieldProgress) {
    fieldProgress.textContent = `${percentage}%`;
  }
  refreshSections();
  refreshMeta();
  refreshATS(); // Recalculate score on update
  updateMissingHighlights();
  updateSectionCounters();
  updateSuggestions();
}

function countFilled() {
  let filled = 0;
  form
    .querySelectorAll("input[data-key], textarea[data-key]")
    .forEach((input) => {
      if (input.value.trim()) {
        filled += 1;
      }
    });
  return filled;
}

function refreshSections() {
  schema.forEach((section) => {
    const complete = sectionHasData(section);
    const navButton = navButtons.get(section.id);
    if (navButton) {
      navButton.classList.toggle("is-complete", complete);
    }
  });
}

function sectionHasData(section) {
  if (section.repeatable) {
    return (state.data[section.id] || []).some((entry) =>
      section.fields.some((field) => entry?.[field.key]?.trim()),
    );
  }
  return section.fields.some((field) => state.data[field.key]?.trim());
}

function refreshMeta() {
  const completed = schema.filter(sectionHasData).length;
  const filled = countFilled();
  if (liveMeta) {
    liveMeta.textContent = `Live Preview · ${completed}/${schema.length} sections active`;
  }
}

async function savePdf() {
  const template = templates[state.templateKey];
  const prepared = prepareData();

  if (!window.html2canvas || !window.jspdf) {
    console.warn("PDF libraries unavailable.");
    return;
  }

  const exportNode = buildExportNode(template, prepared);
  document.body.appendChild(exportNode);
  await waitFrame();

  try {
    const canvas = await window.html2canvas(exportNode, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 36; // 0.5 inch margin
    const printableWidth = pageWidth - margin * 2;
    const printableHeight = pageHeight - margin * 2;
    const ratio = printableWidth / canvas.width;
    const pageCanvasHeight = Math.floor(printableHeight / ratio);

    let pageOffset = 0;
    let pageIndex = 0;
    while (pageOffset < canvas.height) {
      const sliceHeight = Math.min(
        pageCanvasHeight,
        canvas.height - pageOffset,
      );
      const pageCanvas = document.createElement("canvas");
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeight;
      const ctx = pageCanvas.getContext("2d");
      ctx.drawImage(
        canvas,
        0,
        pageOffset,
        canvas.width,
        sliceHeight,
        0,
        0,
        canvas.width,
        sliceHeight,
      );

      const pageImg = pageCanvas.toDataURL("image/png");
      const imgWidth = canvas.width * ratio;
      const imgHeight = sliceHeight * ratio;
      if (pageIndex > 0) {
        pdf.addPage();
      }
      pdf.addImage(pageImg, "PNG", margin, margin, imgWidth, imgHeight);

      pageOffset += sliceHeight;
      pageIndex += 1;
    }
    pdf.save(`${(prepared.fullName || "resume").replace(/\s+/g, "-")}.pdf`);
  } catch (error) {
    console.error("PDF export failed", error);
  } finally {
    document.body.removeChild(exportNode);
  }
}

async function saveDocx() {
  if (!window.docx) {
    console.warn("DOCX library unavailable.");
    return;
  }
  const prepared = prepareData();
  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = window.docx;

  const docChildren = [];
  docChildren.push(
    new Paragraph({
      children: [
        new TextRun({
          text: prepared.fullName || "Your Name",
          bold: true,
          size: 36,
        }),
      ],
    }),
  );
  docChildren.push(
    new Paragraph({
      children: [new TextRun({ text: prepared.role || "Title", size: 22 })],
    }),
  );
  const contactLine = joinValues(
    [prepared.email, prepared.phone, prepared.location, prepared.website],
    " · ",
  );
  if (contactLine) {
    docChildren.push(new Paragraph({ text: contactLine }));
  }

  const addSectionTitle = (title) =>
    docChildren.push(
      new Paragraph({ text: title, heading: HeadingLevel.HEADING_2 }),
    );

  const addParagraph = (text) => {
    if (text) docChildren.push(new Paragraph({ text }));
  };

  const addList = (items = []) => {
    items.forEach((item) => {
      docChildren.push(
        new Paragraph({
          text: item,
          bullet: { level: 0 },
        }),
      );
    });
  };

  const sections = {
    summary: () => {
      addSectionTitle(t("sections.summary"));
      addParagraph(prepared.summary || defaultSummary());
    },
    experience: () => {
      addSectionTitle(t("sections.experience"));
      prepared.experience.forEach((item) => {
        addParagraph(`${item.title || "Role"} · ${item.company || "Company"}`);
        addParagraph(item.period || "Timeline");
        addList(item.highlights || []);
      });
    },
    education: () => {
      addSectionTitle(t("sections.education"));
      prepared.education.forEach((item) => {
        addParagraph(`${item.degree || "Degree"} · ${item.school || "School"}`);
        addParagraph(item.period || "Timeline");
        addParagraph(item.details || "");
      });
    },
    skills: () => {
      addSectionTitle(t("sections.skills"));
      addParagraph(prepared.skillsArray.join(", "));
    },
  };

  state.sectionOrder.forEach((key) => {
    if (state.visibleSections?.[key] && sections[key]) {
      sections[key]();
    }
  });

  const doc = new Document({
    sections: [{ children: docChildren }],
  });
  const blob = await Packer.toBlob(doc);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${(prepared.fullName || "resume").replace(/\s+/g, "-")}.docx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}

function buildExportNode(template, prepared) {
  const node = document.createElement("div");
  node.className = `resume-preview ${template.className}`;
  if (state.compactMode) {
    node.classList.add("compact");
  }
  node.style.position = "absolute";
  node.style.left = "-9999px";
  node.style.top = "0";
  node.style.width = "794px"; /* A4 width 96dpi */
  node.style.background = "#ffffff";
  node.style.padding = "0";
  node.innerHTML = template.render(prepared);

  // Inject export specific styles
  const styleTag = document.createElement("style");
  styleTag.textContent = EXPORT_STYLES;
  node.appendChild(styleTag);

  return node;
}

function waitFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

if (downloadBtn) {
  downloadBtn.addEventListener("click", savePdf);
}

//reset function

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    form.reset();
    state.data = {};
    state.sectionOrder = DEFAULT_SECTION_ORDER.slice();
    state.showMissing = false;
    state.compactMode = false;
    state.photoDataUrl = "";
    state.resumeStyles = {
      accent: "#e9b414",
      heading: "#2d2100",
      text: "#3d4751",
      font: "Outfit",
    };
    state.visibleSections = {
      summary: true,
      experience: true,
      education: true,
      skills: true,
    };
    if (checkBtn) {
      checkBtn.textContent = t("buttons.check");
    }
    if (photoInput) photoInput.value = "";
    if (fontSelect) fontSelect.value = state.resumeStyles.font;
    if (accentColor) accentColor.value = state.resumeStyles.accent;
    if (headingColor) headingColor.value = state.resumeStyles.heading;
    if (textColor) textColor.value = state.resumeStyles.text;
    Object.entries(collections).forEach(([sectionId, collections]) => {
      collections.innerHTML = "";
      const section = schema.find((s) => s.id === sectionId);
      addRepeater(section, collections);
    });
    applyResumeStyles();
    buildVisibilityControls();
    drawPreview();
    refreshStats();
    pushHistory();
  });
}
