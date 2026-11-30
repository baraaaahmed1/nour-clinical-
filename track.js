(() => {
  const STORAGE_KEYS = {
    LANG: "noor_clinical_lang_v1",
    BOOKINGS: "noor_clinical_bookings_v1"
  };

  const DEFAULT_BOOKINGS = [
    {
      id: "TRQ-1041",
      patientName: "طارق محمود",
      phone: "01023456789",
      serviceLabelAr: "التقييم والكشف الأولي",
      serviceLabelEn: "Initial Assessment & Consultation",
      date: "2026-12-02",
      slot: "10:00 AM - 01:00 PM",
      notes: "مراجعة فحوصات حديثة",
      status: "confirmed",
      createdAt: "2026-11-26T14:20:00.000Z"
    },
    {
      id: "SAR-1042",
      patientName: "سارة إبراهيم",
      phone: "01198765432",
      serviceLabelAr: "المتابعة الدورية ومراجعة النتائج",
      serviceLabelEn: "Periodic Follow-up & Results Review",
      date: "2026-12-03",
      slot: "05:00 PM - 10:00 PM",
      notes: "",
      status: "pending",
      createdAt: "2026-11-27T09:15:00.000Z"
    },
    {
      id: "KRM-1043",
      patientName: "كريم حسن",
      phone: "01255443322",
      serviceLabelAr: "الاستشارة الطبية عن بُعد",
      serviceLabelEn: "Remote Medical Consultation",
      date: "2026-12-04",
      slot: "01:00 PM - 05:00 PM",
      notes: "يفضل التواصل عبر مكالمة فيديو",
      status: "completed",
      createdAt: "2026-11-27T11:40:00.000Z"
    }
  ];

  const I18N = {
    ar: {
      pageTitle: "متابعة الطلب | نور كلينيكال",
      brandName: "نور كلينيكال",
      navServices: "الخدمات",
      navBooking: "حجز موعد",
      navTrack: "متابعة الطلب",
      navAdmin: "لوحة التحكم",
      backToSite: "العودة للموقع",
      trackEyebrow: "بوابة استعلام المراجعين",
      trackHeading: "متابعة حالة طلب الحجز",
      trackSubheading:
        "أدخل الرقم المرجعي الخاص بحجزك للاطلاع على الحالة الحالية وموعد الجلسة.",
      lblTrackCode: "الرقم المرجعي",
      phTrackCode: "مثال: OMR-4821",
      btnTrackSearch: "استعلام الآن",
      keepCodeNote: "تنبيه: يجب الاحتفاظ بالرقم المرجعي لمتابعة حالة طلبك في أي وقت.",
      sampleCodesLbl: "أرقام تجريبية سريعة:",
      notFound: "لم يتم العثور على طلب بهذا الرقم المرجعي. تأكد من كتابته بشكل صحيح.",
      lblPatient: "اسم المراجع",
      lblService: "الخدمة",
      lblDate: "التاريخ",
      lblSlot: "الفترة الزمنية",
      lblStatus: "حالة الطلب",
      lblNotes: "ملاحظات",
      stPending: "قيد المراجعة",
      stConfirmed: "مؤكد",
      stCompleted: "مكتمل",
      stCancelled: "ملغي"
    },
    en: {
      pageTitle: "Track Booking | Noor Clinical",
      brandName: "Noor Clinical",
      navServices: "Services",
      navBooking: "Book Now",
      navTrack: "Track Booking",
      navAdmin: "Admin Panel",
      backToSite: "Back to Site",
      trackEyebrow: "Patient Status Portal",
      trackHeading: "Track Your Booking Status",
      trackSubheading:
        "Enter your reference code to check your current booking status and appointment time.",
      lblTrackCode: "Reference Code",
      phTrackCode: "Example: OMR-4821",
      btnTrackSearch: "Check Status",
      keepCodeNote: "Important: Keep your reference code safe to track your booking anytime.",
      sampleCodesLbl: "Quick sample codes:",
      notFound: "No booking found with this reference code. Please double-check and try again.",
      lblPatient: "Patient Name",
      lblService: "Service",
      lblDate: "Date",
      lblSlot: "Time Window",
      lblStatus: "Status",
      lblNotes: "Notes",
      stPending: "Pending Review",
      stConfirmed: "Confirmed",
      stCompleted: "Completed",
      stCancelled: "Cancelled"
    }
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEYS.LANG) === "en" ? "en" : "ar";
  }

  function readBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      if (!raw) return DEFAULT_BOOKINGS;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_BOOKINGS;
    } catch {
      return DEFAULT_BOOKINGS;
    }
  }

  function getStatusLabel(status, lang) {
    const dict = I18N[lang];
    if (status === "confirmed") return dict.stConfirmed;
    if (status === "completed") return dict.stCompleted;
    if (status === "cancelled") return dict.stCancelled;
    return dict.stPending;
  }

  function renderResult(codeRaw) {
    const lang = getLang();
    const dict = I18N[lang];
    const box = document.getElementById("trackResultBox");
    if (!box) return;

    const cleanCode = codeRaw.trim().toUpperCase();
    if (!cleanCode) {
      box.innerHTML = "";
      return;
    }

    const found = readBookings().find(
      (b) => String(b.id || "").trim().toUpperCase() === cleanCode
    );

    if (!found) {
      box.innerHTML = `<div class="feedback-box is-error">${dict.notFound}</div>`;
      return;
    }

    const serviceText =
      lang === "en"
        ? found.serviceLabelEn || found.serviceLabelAr || "-"
        : found.serviceLabelAr || found.serviceLabelEn || "-";
    const st = found.status || "pending";

    box.innerHTML = `
      <div class="auto-preview-box" style="padding: 18px; border-radius: var(--r-md);">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; flex-wrap: wrap;">
          <span class="ref-code" style="font-size: 0.96rem;">${found.id}</span>
          <span class="status-badge st-${st}">${getStatusLabel(st, lang)}</span>
        </div>
        <div class="live-summary-strip" style="grid-template-columns: repeat(2, minmax(0, 1fr)); margin-bottom: 0;">
          <div class="summary-cell">
            <small>${dict.lblPatient}</small>
            <strong>${found.patientName || "-"}</strong>
          </div>
          <div class="summary-cell">
            <small>${dict.lblService}</small>
            <strong>${serviceText}</strong>
          </div>
          <div class="summary-cell">
            <small>${dict.lblDate}</small>
            <strong>${found.date || "-"}</strong>
          </div>
          <div class="summary-cell">
            <small>${dict.lblSlot}</small>
            <strong>${found.slot || "-"}</strong>
          </div>
        </div>
        ${
          found.notes
            ? `<div style="margin-top: 10px; font-size: 0.85rem; color: var(--ink-muted);"><strong>${dict.lblNotes}:</strong> ${found.notes}</div>`
            : ""
        }
      </div>
    `;
  }

  function renderSampleCodes() {
    const row = document.getElementById("sampleCodesRow");
    const input = document.getElementById("trackingCodeInput");
    if (!row || !input) return;

    row.innerHTML = "";
    readBookings()
      .slice(0, 3)
      .forEach((b) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quick-fill-btn";
        btn.textContent = b.id;
        btn.addEventListener("click", () => {
          input.value = b.id;
          renderResult(b.id);
        });
        row.appendChild(btn);
      });
  }

  function applyLang(lang) {
    const code = lang === "en" ? "en" : "ar";
    const dict = I18N[code];

    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    const label = document.getElementById("langLabel");
    if (label) label.textContent = code === "ar" ? "EN" : "AR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-placeholder-key]").forEach((el) => {
      const key = el.getAttribute("data-placeholder-key");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    localStorage.setItem(STORAGE_KEYS.LANG, code);

    const currentVal = document.getElementById("trackingCodeInput")?.value || "";
    if (currentVal.trim()) {
      renderResult(currentVal);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(getLang());
    renderSampleCodes();

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        applyLang(getLang() === "ar" ? "en" : "ar");
      });
    }

    const form = document.getElementById("trackForm");
    const input = document.getElementById("trackingCodeInput");
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        renderResult(input.value);
      });
    }

    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get("code");
    if (codeParam && input) {
      input.value = codeParam;
      renderResult(codeParam);
    }
  });
})();