let currentLanguage = "en";
let siteData = null;
const $ = (id) => document.getElementById(id);
const t = (value) => {
  if (value && typeof value === "object") return value[currentLanguage] ?? value.en ?? "";
  return value ?? "";
};
const icon = (name, fallback = "lucide:circle") => `<iconify-icon icon="${name || fallback}"></iconify-icon>`;
const safe = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render() {
  const d = siteData;
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = `${d.site.name} — ${currentLanguage === "ar" ? "مساحتي الشخصية" : "Personal Space"}`;
  $("brandName").textContent = d.site.name;
  $("availability").textContent = t(d.site.availability);
  $("location").textContent = t(d.site.location);
  $("heroTitle").innerHTML = currentLanguage === "ar" ? `مرحباً، أنا<br><span class="blue-text">${safe(d.site.name)}.</span>` : `Hello, I'm<br><span class="blue-text">${safe(d.site.name)}.</span>`;
  $("heroDescription").textContent = t(d.site.description);
  $("exploreButton").innerHTML = `${currentLanguage === "ar" ? "استكشف المشاريع" : "Explore projects"} ${icon("lucide:arrow-up-left")}`;
  $("linksButton").textContent = currentLanguage === "ar" ? "روابطي" : "My links";
  $("year").textContent = new Date().getFullYear();
  $("navigation").innerHTML = d.navigation.map(n => `<a href="#${safe(n.id)}">${icon(n.icon)}<span>${safe(t(n.label))}</span></a>`).join("");
  $("languageButton").textContent = currentLanguage === "en" ? "عربي" : "English";
  const labels = {
    projects: [currentLanguage === "ar" ? "أعمالي" : "WHAT I'M BUILDING", currentLanguage === "ar" ? "مشاريعي" : "Selected projects"],
    files: [currentLanguage === "ar" ? "موارد قابلة للتحميل" : "DOWNLOADS & RESOURCES", currentLanguage === "ar" ? "مكتبة الملفات" : "Files library"],
    links: [currentLanguage === "ar" ? "تجدني على الإنترنت" : "FIND ME ONLINE", currentLanguage === "ar" ? "حساباتي وروابطي" : "Elsewhere online"],
    about: [currentLanguage === "ar" ? "نبذة بسيطة" : "A LITTLE INTRO", t(d.about.title)]
  };
  for (const key of Object.keys(labels)) {
    $(key + "Kicker").textContent = labels[key][0];
    $(key + "Title").textContent = labels[key][1];
  }
  $("projectGrid").innerHTML = d.projects.length ? d.projects.map(p => `
    <article class="project-card">
      <div class="project-card-top"><span class="project-icon">${icon(p.icon)}</span><span class="project-status">${safe(t(p.status))}</span></div>
      <div class="project-category">${safe(t(p.category))}</div><h3>${safe(p.name)}</h3>
      <p>${safe(t(p.description))}</p>
      ${p.url ? `<a class="project-open" href="${safe(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${safe(p.name)}">${icon("lucide:arrow-up-right")}</a>` : ""}
    </article>`).join("") : `<div class="empty-state">${icon("lucide:folder-open")}<span>${currentLanguage === "ar" ? "لا توجد مشاريع مضافة حالياً." : "No projects added yet."}</span></div>`;
  $("filesList").innerHTML = d.files.length ? d.files.map(f => `
    <a class="file-row" href="${safe(f.url)}" ${f.download ? "download" : 'target="_blank" rel="noopener noreferrer"'}>
      <span class="file-main"><span class="row-icon">${icon(f.icon || "lucide:file-down")}</span><span><span class="row-title">${safe(f.name)}</span><span class="row-subtitle">${safe(t(f.description))}</span></span></span>
      <span class="row-meta">${safe(f.type || "FILE")}${f.size ? " · " + safe(f.size) : ""}</span><span class="row-arrow">${icon("lucide:download")}</span>
    </a>`).join("") : `<div class="empty-state">${icon("lucide:folder-open")}<span>${currentLanguage === "ar" ? "مكتبة الملفات جاهزة. أضف ملفاتك داخل data.json وستظهر هنا." : "Your file library is ready. Add files in data.json and they will appear here."}</span></div>`;
  $("socialList").innerHTML = d.socials.map(s => `
    <a class="social-row" href="${safe(s.url)}" target="_blank" rel="noopener noreferrer">
      <span class="social-main"><span class="row-icon">${icon(s.icon)}</span><span><span class="row-title">${safe(s.name)}</span><span class="row-subtitle">${safe(s.handle || t(s.note))}</span></span></span>
      <span class="row-meta">${safe(t(s.note))}</span><span class="row-arrow">${icon("lucide:arrow-up-right")}</span>
    </a>`).join("");
  $("aboutText").textContent = t(d.about.text);
  $("highlights").innerHTML = (d.about.highlights || []).map(h => `<div class="highlight"><span>${safe(t(h.label))}</span><strong>${safe(t(h.value))}</strong></div>`).join("");
  $("footerNote").textContent = t(d.footer.note);
  $("topLink").textContent = currentLanguage === "ar" ? "العودة للأعلى ↑" : "BACK TO TOP ↑";
}
async function init() {
  try {
    const response = await fetch("./data.json", {cache: "no-store"});
    if (!response.ok) throw new Error("data.json not found");
    siteData = await response.json();
    render();
  } catch (error) {
    $("loadError").hidden = false;
    console.error(error);
  }
}
$("languageButton").addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  if (siteData) render();
});
init();
