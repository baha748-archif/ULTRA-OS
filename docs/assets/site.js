const translations = {
  en: {
    skip: "Skip to content",
    nav_inside: "What's inside",
    nav_start: "Get started",
    nav_source: "Source",
    nav_download: "Download",
    eyebrow: "DEBIAN LIVE · 64-BIT PC · EARLY PREVIEW",
    hero_title: "A small, bootable<br><span class=\"title-accent\">Linux starting point.</span>",
    hero_lede: "Try a minimal Debian-based system from a USB drive. Explore the command line, then restart to return to your usual system.",
    download_button: "Explore downloads",
    source_button: "View source",
    release_loading: "Checking for the latest release…",
    release_missing: "No public ISO release yet. Browse the source and build history while the first download is prepared.",
    release_unavailable: "Release information is temporarily unavailable. You can still browse all releases directly.",
    release_ready: "Latest: {tag} · {size}. Checksum: ",
    releases_link: "View releases",
    meta_bios: "Legacy BIOS + UEFI",
    meta_secure: "Secure Boot off",
    meta_noinstall: "No installer yet",
    preview_label: "A WORK IN PROGRESS",
    preview_text: "The current image is console-only. No graphical desktop or disk installer is included.",
    preview_link: "See what's included",
    inside_eyebrow: "THE IDEA",
    inside_title: "Just enough to get going.",
    inside_lede: "A practical little live system, built in the open and kept honest about what it can do.",
    card_boot_title: "Boot, don't install",
    card_boot_text: "Start from a USB drive and leave the operating system on your computer alone. This image is a live preview, not an installer.",
    card_base_title: "A dependable base",
    card_base_text: "Built with Debian 12 and Debian Live tools. The package list is in the repository for anyone to inspect.",
    card_verify_title: "Verify before boot",
    card_verify_text: "Every release includes a SHA-256 checksum so you can check the download before writing it to a drive.",
    spec_eyebrow: "NO SURPRISES",
    spec_title: "Know what you're downloading.",
    spec_lede: "ULTRA OS is early-stage software. Here is the current image, without the wish list.",
    packages_link: "Inspect the package list",
    spec_base: "Base system",
    spec_arch: "Architecture",
    spec_boot: "Boot modes",
    spec_boot_value: "Legacy BIOS + UEFI",
    spec_interface: "Interface",
    spec_interface_value: "Text console only",
    spec_install: "Disk installer",
    spec_license: "Project license",
    spec_not_yet: "Not included yet",
    spec_license_value: "Not published yet",
    start_eyebrow: "YOUR FIRST BOOT",
    start_title: "Three small steps.",
    start_lede: "When a public ISO is available, here's how to try it safely.",
    step_download_title: "Download & verify",
    step_download_text: "Get the ISO and its checksum from the same release, then verify the SHA-256 value.",
    step_usb_title: "Write to USB",
    step_usb_text: "Use a trusted image writer. Writing an image erases the USB drive you select.",
    step_boot_title: "Boot & explore",
    step_boot_text: "Choose the USB from your PC boot menu. Disable Secure Boot if required by your firmware.",
    safety_note: "Important: creating a bootable USB erases the selected drive. Double-check the device before confirming.",
    community_eyebrow: "BUILT IN PUBLIC",
    community_title: "Early days. Open doors.",
    community_text: "Found a boot issue? Have a focused idea? Help make the next image a little better.",
    issue_button: "Report an issue",
    contribute_button: "How to contribute",
    footer_note: "A Debian Live experiment, built one careful step at a time.",
    footer_source: "Source",
    footer_releases: "Releases",
    footer_issues: "Issues",
    switch_language: "Switch language to Arabic",
    current_year: new Date().getFullYear()
  },
  ar: {
    skip: "تجاوز إلى المحتوى",
    nav_inside: "محتويات النظام",
    nav_start: "ابدأ الاستخدام",
    nav_source: "المصدر",
    nav_download: "التنزيل",
    eyebrow: "ديبيان لايف · حاسوب ٦٤-بت · نسخة أولية",
    hero_title: "بداية صغيرة قابلة للإقلاع<br><span class=\"title-accent\">لاستكشاف لينكس.</span>",
    hero_lede: "جرّب نظامًا بسيطًا مبنيًا على ديبيان من ذاكرة USB. استكشف سطر الأوامر، ثم أعد التشغيل للعودة إلى نظامك المعتاد.",
    download_button: "استكشف التنزيلات",
    source_button: "تصفح الشيفرة",
    release_loading: "جارٍ التحقق من أحدث إصدار…",
    release_missing: "لا يتوفر إصدار ISO عام بعد. تصفح الشيفرة وسجل البناء ريثما يجهز أول تنزيل.",
    release_unavailable: "معلومات الإصدارات غير متاحة مؤقتًا. يمكنك تصفح جميع الإصدارات مباشرة.",
    release_ready: "الأحدث: {tag} · {size}. التحقق: ",
    releases_link: "تصفح الإصدارات",
    meta_bios: "BIOS تقليدي وUEFI",
    meta_secure: "الإقلاع الآمن معطّل",
    meta_noinstall: "لا يوجد مثبّت بعد",
    preview_label: "المشروع قيد التطوير",
    preview_text: "الصورة الحالية تعمل بسطر الأوامر فقط؛ لا تتضمن سطح مكتب رسوميًا أو مثبّتًا للنظام.",
    preview_link: "تعرف على المحتويات",
    inside_eyebrow: "الفكرة",
    inside_title: "ما تحتاجه للبدء فقط.",
    inside_lede: "نظام لايف عملي صغير، يُبنى علنًا ويشرح بوضوح ما يستطيع فعله.",
    card_boot_title: "أقلِع دون تثبيت",
    card_boot_text: "شغّل النظام من ذاكرة USB دون المساس بنظام حاسوبك. هذه صورة للتجربة المباشرة وليست مثبّتًا.",
    card_base_title: "أساس موثوق",
    card_base_text: "مبني بأدوات ديبيان ١٢ وديبيان لايف. قائمة الحزم متاحة في المستودع للاطلاع.",
    card_verify_title: "تحقق قبل الإقلاع",
    card_verify_text: "يتضمن كل إصدار قيمة تحقق SHA-256 لفحص سلامة التنزيل قبل نسخه إلى الذاكرة.",
    spec_eyebrow: "بلا مفاجآت",
    spec_title: "اعرف ما الذي ستنزّله.",
    spec_lede: "ألترا أو إس ما زال في بداياته. هذه مواصفات الصورة الحالية دون وعود مستقبلية.",
    packages_link: "اطلع على قائمة الحزم",
    spec_base: "النظام الأساسي",
    spec_arch: "المعمارية",
    spec_boot: "أنماط الإقلاع",
    spec_boot_value: "BIOS تقليدي وUEFI",
    spec_interface: "الواجهة",
    spec_interface_value: "سطر أوامر فقط",
    spec_install: "التثبيت على القرص",
    spec_license: "ترخيص المشروع",
    spec_not_yet: "غير متاح بعد",
    spec_license_value: "لم يُنشر بعد",
    start_eyebrow: "إقلاعك الأول",
    start_title: "ثلاث خطوات بسيطة.",
    start_lede: "عند توفر صورة ISO عامة، إليك طريقة تجربتها بأمان.",
    step_download_title: "نزّل وتحقق",
    step_download_text: "نزّل ملف ISO وقيمة التحقق من الإصدار نفسه، ثم تحقق من SHA-256.",
    step_usb_title: "انسخ إلى USB",
    step_usb_text: "استخدم أداة موثوقة لكتابة الصور. كتابة الصورة تمسح ذاكرة USB المحددة.",
    step_boot_title: "أقلع واستكشف",
    step_boot_text: "اختر ذاكرة USB من قائمة إقلاع الحاسوب. عطّل Secure Boot إذا تطلبت البرامج الثابتة ذلك.",
    safety_note: "تنبيه: إنشاء ذاكرة USB قابلة للإقلاع يمسح محتوياتها. تحقق من اختيار الجهاز الصحيح قبل التأكيد.",
    community_eyebrow: "نبنيه علنًا",
    community_title: "المشروع في بدايته. شاركنا.",
    community_text: "واجهت مشكلة في الإقلاع؟ لديك فكرة محددة؟ ساعدنا في تحسين الإصدار القادم.",
    issue_button: "أبلغ عن مشكلة",
    contribute_button: "كيفية المساهمة",
    footer_note: "تجربة مبنية على ديبيان لايف، خطوة مدروسة في كل مرة.",
    footer_source: "الشيفرة",
    footer_releases: "الإصدارات",
    footer_issues: "المشكلات",
    switch_language: "التبديل إلى الإنجليزية",
    current_year: new Date().getFullYear()
  }
};

const languageToggle = document.querySelector("#language-toggle");
const downloadLink = document.querySelector("#download-iso");
const releaseNote = document.querySelector("#release-note");
let currentLanguage = "en";
let latestRelease;
let releaseStatus = "loading";

function localize(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = translations[language][element.dataset.i18n];
    if (translated) element.innerHTML = translated;
  });
  languageToggle.textContent = language === "ar" ? "EN" : "عربي";
  languageToggle.setAttribute("aria-label", translations[language].switch_language);
  languageToggle.setAttribute("aria-pressed", String(language === "ar"));
  renderReleaseNote();
}

function renderReleaseNote() {
  if (!releaseNote) return;
  releaseNote.replaceChildren();
  if (releaseStatus === "loading") {
    releaseNote.textContent = translations[currentLanguage].release_loading;
    return;
  }
  if (!latestRelease) {
    const message = releaseStatus === "unavailable"
      ? translations[currentLanguage].release_unavailable
      : translations[currentLanguage].release_missing;
    releaseNote.append(document.createTextNode(`${message} `));
    const releasesLink = document.createElement("a");
    releasesLink.href = "https://github.com/baha748-archif/ULTRA-OS/releases";
    releasesLink.textContent = translations[currentLanguage].releases_link;
    releaseNote.append(releasesLink);
    return;
  }

  const { iso, checksum } = latestRelease;

  const size = new Intl.NumberFormat(currentLanguage === "ar" ? "ar" : "en", {
    maximumFractionDigits: 0
  }).format(Math.round(iso.size / (1024 * 1024)));
  const message = translations[currentLanguage].release_ready
    .replace("{tag}", latestRelease.tag_name)
    .replace("{size}", `${size} MB`);
  releaseNote.append(document.createTextNode(message));
  const checksumLink = document.createElement("a");
  checksumLink.href = checksum.browser_download_url;
  checksumLink.textContent = "SHA-256";
  checksumLink.setAttribute("download", "");
  releaseNote.append(checksumLink);

  downloadLink.href = iso.browser_download_url;
  downloadLink.setAttribute("download", "");
  downloadLink.setAttribute("aria-label", `${translations[currentLanguage].download_button}: ${iso.name}`);
}

languageToggle?.addEventListener("click", () => {
  localize(currentLanguage === "en" ? "ar" : "en");
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
localize(currentLanguage);

fetch("https://api.github.com/repos/baha748-archif/ULTRA-OS/releases?per_page=20", {
  headers: { Accept: "application/vnd.github+json" }
})
  .then((response) => {
    if (!response.ok) throw new Error(`Release lookup returned ${response.status}`);
    return response.json();
  })
  .then((releases) => {
    if (!Array.isArray(releases)) throw new Error("Release lookup returned an unexpected response");
    const release = releases.find((entry) => {
      if (entry.draft || !Array.isArray(entry.assets)) return false;
      return entry.assets.some((asset) => asset.name.endsWith(".iso")) &&
        entry.assets.some((asset) => asset.name.endsWith(".sha256"));
    });
    latestRelease = release
      ? {
          tag_name: release.tag_name,
          iso: release.assets.find((asset) => asset.name.endsWith(".iso")),
          checksum: release.assets.find((asset) => asset.name.endsWith(".sha256"))
        }
      : null;
    releaseStatus = release ? "available" : "missing";
    renderReleaseNote();
  })
  .catch((error) => {
    console.error("Unable to load ULTRA OS release information.", error);
    latestRelease = null;
    releaseStatus = "unavailable";
    renderReleaseNote();
  });
