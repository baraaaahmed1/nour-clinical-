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
      pageTitle: "نور كلينيكال | Noor Clinical",
      brandName: "نور كلينيكال",
      navServices: "الخدمات",
      navStack: "التقنيات",
      navFlow: "الأوتوميشن",
      navBooking: "حجز موعد",
      navTrack: "متابعة الطلب",
      navFaq: "الأسئلة",
      navAdmin: "لوحة التحكم",
      heroBadge: "حجز المواعيد وإدارة التشغيل",
      heroTitle: "نظام حجز مواعيد متكامل مع أوتوميشن وتبديل فوري للغة",
      heroDesc:
        "منصة عملية لحجز المواعيد وإدارة الطلبات، مبنية بهيكلة قابلة للربط مع PHP أو React أو Python، مع أتمتة لتوزيع الفترات وتصدير البيانات.",
      heroCta: "احجز موعداً الآن",
      heroSecCta: "التقنيات والربط",
      m1Val: "أوتوميشن فوري",
      m1Lbl: "معاينة حية وتوليد كود تلقائي",
      m2Val: "AR / EN",
      m2Lbl: "عربي وإنجليزي RTL / LTR",
      m3Val: "PHP • React • Python",
      m3Lbl: "جاهز للتكامل مع الأنظمة",
      hoursTitle: "مواعيد العمل",
      liveTag: "مفتوح",
      day1: "السبت – الأربعاء",
      time1: "10:00 ص – 10:00 م",
      day2: "الخميس",
      time2: "12:00 م – 8:00 م",
      day3: "الجمعة",
      time3: "عطلة أسبوعية",
      autoRuleLbl: "قاعدة الأوتوميشن النشطة",
      autoRuleVal: "تعيين الحالة تلقائياً إلى «قيد المراجعة» مع رقم مرجعي فوري",
      srvTitle: "الخدمات والمسارات",
      srvDesc: "اختر الخدمة المناسبة ليتم تعبئتها تلقائياً في نموذج الحجز",
      pickSrv: "اختيار المسار",
      srv1Dur: "30 دقيقة",
      srv1Name: "التقييم والكشف الأولي",
      srv1Text: "فحص شامل للحالة وتحديد خطة المتابعة المناسبة بدقة.",
      srv2Dur: "20 دقيقة",
      srv2Name: "المتابعة الدورية ومراجعة النتائج",
      srv2Text: "مراجعة التحاليل والتقارير وتحديث خطة المتابعة بشكل منظم.",
      srv3Dur: "عن بُعد",
      srv3Name: "الاستشارة الطبية عن بُعد",
      srv3Text: "جلسة استشارية أونلاين مع تسجيل فوري للطلب في جدول المواعيد.",
      stackTitle: "بيئات الربط والتكامل",
      stackDesc: "هيكلة مرنة تتوافق مع مسارات العمل في PHP وReact وPython",
      phpTitle: "تكامل الخوادم وقواعد البيانات",
      phpDesc: "ربط نموذج الحجز ولوحة التحكم مع نقاط نهاية PHP وMySQL لتخزين المواعيد وإرسال التنبيهات.",
      reactTitle: "مكونات واجهة تفاعلية",
      reactDesc: "قابلية تحويل البطاقات والنماذج وجداول الحالة إلى مكونات React قابلة لإعادة الاستخدام وإدارة الحالة.",
      pyTitle: "أتمتة الجدولة والمعالجة",
      pyDesc: "ربط السجلات بخدمات Python أو FastAPI/Flask لأتمتة التقارير اليومية وتصفية المواعيد وتصدير البيانات.",
      flowTitle: "خطوات الأوتوميشن والحجز",
      flowDesc: "تدفق تلقائي يقلل الإدخال اليدوي ويربط العميل بلوحة الإدارة",
      step1Title: "1. تعبئة تلقائية للخدمة",
      step1Desc: "اختيار المسار يملأ الحقل تلقائياً ويوجهك لنموذج الحجز.",
      step2Title: "2. توليد كود وتخزين فوري",
      step2Desc: "إنشاء رقم مرجعي تلقائي وحفظ الطلب مباشرة في السجل.",
      step3Title: "3. متابعة وتصدير البيانات",
      step3Desc: "تحديث الحالات وتصدير السجلات بصيغة JSON أو CSV من الأدمن.",
      bookTitle: "حجز موعد جديد",
      bookDesc: "أدخل بياناتك ليتم تسجيل الحجز تلقائياً داخل لوحة التحكم",
      sumNameLbl: "المراجع",
      sumSrvLbl: "الخدمة",
      sumDateLbl: "الموعد",
      sumEmpty: "—",
      lblName: "الاسم الكامل",
      phName: "اكتب الاسم الكامل",
      lblPhone: "رقم الهاتف",
      phPhone: "01xxxxxxxxx",
      lblService: "نوع الخدمة",
      optService: "اختر الخدمة المطلوبة",
      lblDate: "تاريخ الموعد",
      lblSlot: "الفترة الزمنية",
      optSlot: "اختر الفترة المناسبة",
      slot1: "الصباحية (10:00 ص – 01:00 م)",
      slot2: "الظهيرة (01:00 م – 05:00 م)",
      slot3: "المسائية (05:00 م – 10:00 م)",
      lblNotes: "ملاحظات إضافية",
      phNotes: "ملاحظات اختيارية",
      autoDateLbl: "تعبئة أقرب تاريخ متاح تلقائياً عند تركه فارغاً",
      btnQuickFill: "تعبئة تجريبية سريعة",
      btnSubmit: "إرسال طلب الحجز",
      goAdmin: "عرض الحجوزات في لوحة التحكم",
      faqTitle: "الأسئلة الشائعة",
      q1: "كيف يتم حفظ ومتابعة طلبات الحجز؟",
      a1: "يُسجل كل طلب برقم مرجعي ويظهر فوراً في لوحة التحكم لتحديث حالته أو البحث عنه أو تصديره.",
      q2: "كيف يمكن ربط النظام بـ PHP أو React أو Python؟",
      a2: "كل حجز يُحفظ ككائن بيانات واضح يمكن تصديره كـ JSON أو CSV أو إرساله مباشرة إلى واجهة React أو خادم PHP أو خدمة Python.",
      errRequired: "يرجى إدخال الاسم ورقم الهاتف والخدمة والفترة الزمنية.",
      errPhone: "يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
      errPastDate: "يرجى اختيار تاريخ يبدأ من اليوم فصاعداً.",
      okPrefix: "تم تسجيل الحجز بنجاح برقم مرجعي",
      okSuffix: "— يجب الاحتفاظ بالرقم المرجعي لمتابعة حالة الطلب من صفحة المتابعة."
    },
    en: {
      pageTitle: "Noor Clinical | Noor Clinical",
      brandName: "Noor Clinical",
      navServices: "Services",
      navStack: "Stack",
      navFlow: "Automation",
      navBooking: "Book Now",
      navTrack: "Track Booking",
      navFaq: "FAQ",
      navAdmin: "Admin Panel",
      heroBadge: "Appointment & Operations System",
      heroTitle: "Structured appointment booking with automation and instant bilingual switch",
      heroDesc:
        "A practical booking and queue system structured to integrate with PHP, React, or Python, with automated slot rules and data export.",
      heroCta: "Book an Appointment",
      heroSecCta: "Stack & Integration",
      m1Val: "Instant Automation",
      m1Lbl: "Live preview & reference code",
      m2Val: "AR / EN",
      m2Lbl: "Live Arabic & English RTL/LTR",
      m3Val: "PHP • React • Python",
      m3Lbl: "Ready for stack integration",
      hoursTitle: "Working Hours",
      liveTag: "Open",
      day1: "Sat – Wed",
      time1: "10:00 AM – 10:00 PM",
      day2: "Thursday",
      time2: "12:00 PM – 8:00 PM",
      day3: "Friday",
      time3: "Closed",
      autoRuleLbl: "Active Automation Rule",
      autoRuleVal: "Auto-assigns «Pending Review» status with an instant reference ID",
      srvTitle: "Services & Pathways",
      srvDesc: "Pick a pathway to prefill the booking form automatically",
      pickSrv: "Select Pathway",
      srv1Dur: "30 mins",
      srv1Name: "Initial Assessment & Consultation",
      srv1Text: "Comprehensive intake evaluation and clear follow-up planning.",
      srv2Dur: "20 mins",
      srv2Name: "Periodic Follow-up & Results Review",
      srv2Text: "Review lab reports and adjust follow-up schedules cleanly.",
      srv3Dur: "Remote",
      srv3Name: "Remote Medical Consultation",
      srv3Text: "Virtual session with immediate record logging in the schedule.",
      stackTitle: "Integration Environments",
      stackDesc: "Flexible data structure designed for PHP, React, and Python workflows",
      phpTitle: "Server & Database Integration",
      phpDesc: "Connect booking submissions and admin actions with PHP and MySQL endpoints for persistence and alerts.",
      reactTitle: "Interactive UI Components",
      reactDesc: "Adapt cards, booking forms, and status tables into reusable React components with clean state handling.",
      pyTitle: "Scheduling & Task Automation",
      pyDesc: "Wire records to Python or FastAPI/Flask services to automate daily reports, filtering, and exports.",
      flowTitle: "Automation & Booking Flow",
      flowDesc: "Automated steps that reduce manual typing and sync directly with admin",
      step1Title: "1. Auto-Fill Selected Service",
      step1Desc: "Selecting a pathway fills the form field and scrolls smoothly to booking.",
      step2Title: "2. Reference ID & Instant Log",
      step2Desc: "Generates a reference code and stores the booking directly in the queue.",
      step3Title: "3. Track & Export Records",
      step3Desc: "Update status, search, and export JSON or CSV right from the admin panel.",
      bookTitle: "Book an Appointment",
      bookDesc: "Submit details to log the booking automatically in the admin panel",
      sumNameLbl: "Patient",
      sumSrvLbl: "Service",
      sumDateLbl: "Schedule",
      sumEmpty: "—",
      lblName: "Full Name",
      phName: "Enter full name",
      lblPhone: "Phone Number",
      phPhone: "01xxxxxxxxx",
      lblService: "Service",
      optService: "Select a service",
      lblDate: "Date",
      lblSlot: "Time Window",
      optSlot: "Select a time window",
      slot1: "Morning (10:00 AM – 01:00 PM)",
      slot2: "Afternoon (01:00 PM – 05:00 PM)",
      slot3: "Evening (05:00 PM – 10:00 PM)",
      lblNotes: "Notes",
      phNotes: "Optional notes",
      autoDateLbl: "Auto-fill next available date if left empty",
      btnQuickFill: "Quick Sample Fill",
      btnSubmit: "Submit Booking",
      goAdmin: "View bookings in Admin Panel",
      faqTitle: "Frequently Asked Questions",
      q1: "How are booking requests stored and tracked?",
      a1: "Each booking gets a reference code and appears immediately in the admin panel for updates, search, and export.",
      q2: "How does this fit PHP, React, or Python projects?",
      a2: "Bookings are stored as structured JSON records ready for export or integration with React, PHP, or Python.",
      errRequired: "Please enter name, phone number, service, and time window.",
      errPhone: "Please enter a valid phone number (at least 8 digits).",
      errPastDate: "Please choose today or a future date.",
      okPrefix: "Booking confirmed under reference code",
      okSuffix: "— please keep this reference code to track your request status."
    }
  };

  function seedBookings() {
    try {
      if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
        localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
      }
    } catch (_) {}
  }

  function readBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function writeBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
    } catch (_) {}
  }

  function buildCustomerRefId(fullName) {
    const arabicMap = {
      ا: "A", أ: "A", إ: "I", آ: "A", ب: "B", ت: "T", ث: "TH", ج: "G", ح: "H",
      خ: "KH", د: "D", ذ: "DH", ر: "R", ز: "Z", س: "S", ش: "SH", ص: "S", ض: "D",
      ط: "T", ظ: "Z", ع: "A", غ: "GH", ف: "F", ق: "Q", ك: "K", ل: "L", م: "M",
      ن: "N", ه: "H", و: "W", ي: "Y", ى: "Y", ة: "H"
    };

    let latinLetters = "";
    for (const ch of String(fullName || "").trim()) {
      if (/[a-zA-Z]/.test(ch)) {
        latinLetters += ch.toUpperCase();
      } else if (arabicMap[ch]) {
        latinLetters += arabicMap[ch];
      }
    }

    const prefix = (latinLetters || "CLT").slice(0, 3).padEnd(3, "X");
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-${num}`;
  }

  function syncLiveSummary() {
    const lang = localStorage.getItem(STORAGE_KEYS.LANG) === "en" ? "en" : "ar";
    const emptyText = I18N[lang].sumEmpty;

    const nameVal = (document.getElementById("patientName")?.value || "").trim();
    const srvVal = (document.getElementById("serviceSelect")?.value || "").trim();
    const dateVal = (document.getElementById("appointmentDate")?.value || "").trim();
    const slotVal = (document.getElementById("appointmentSlot")?.value || "").trim();

    const sumName = document.getElementById("sumNameVal");
    const sumSrv = document.getElementById("sumSrvVal");
    const sumDate = document.getElementById("sumDateVal");

    if (sumName) sumName.textContent = nameVal || emptyText;
    if (sumSrv) sumSrv.textContent = srvVal || emptyText;
    if (sumDate) {
      sumDate.textContent =
        dateVal || slotVal ? `${dateVal || ""} ${slotVal ? "• " + slotVal : ""}`.trim() : emptyText;
    }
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

    document.querySelectorAll("select option[data-i18n]").forEach((opt) => {
      const key = opt.getAttribute("data-i18n");
      if (key && dict[key]) opt.textContent = dict[key];
    });

    try {
      localStorage.setItem(STORAGE_KEYS.LANG, code);
    } catch (_) {}

    syncLiveSummary();
  }

  function initScrollChrome() {
    const bar = document.getElementById("scrollProgress");
    const header = document.getElementById("siteHeader");

    const update = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const max =
        (document.documentElement.scrollHeight || 0) -
        (document.documentElement.clientHeight || 0);
      const ratio = max > 0 ? Math.min(100, Math.max(0, (top / max) * 100)) : 0;
      if (bar) bar.style.width = `${ratio}%`;
      if (header) header.classList.toggle("is-scrolled", top > 14);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initServiceAutomation() {
    const selectEl = document.getElementById("serviceSelect");
    const slotEl = document.getElementById("appointmentSlot");
    const bookingEl = document.getElementById("booking");

    document.querySelectorAll(".select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-service-value");
        if (selectEl && val) {
          selectEl.value = val;
        }
        if (slotEl && !slotEl.value) {
          slotEl.value =
            val === "الاستشارة الطبية عن بُعد"
              ? "05:00 PM - 10:00 PM"
              : "10:00 AM - 01:00 PM";
        }
        syncLiveSummary();
        if (bookingEl) {
          bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function initBooking() {
    const form = document.getElementById("bookingForm");
    const box = document.getElementById("formFeedback");
    const dateInput = document.getElementById("appointmentDate");
    const autoDateCheck = document.getElementById("autoAssignDateBtn");
    const quickFillBtn = document.getElementById("quickFillBtn");
    const today = new Date().toISOString().split("T")[0];

    if (dateInput && !dateInput.min) dateInput.min = today;
    if (!form || !box) return;

    ["patientName", "serviceSelect", "appointmentDate", "appointmentSlot"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", syncLiveSummary);
        el.addEventListener("change", syncLiveSummary);
      }
    });

    if (quickFillBtn) {
      quickFillBtn.addEventListener("click", (ev) => {
        if (ev) ev.preventDefault();
        const isEn = document.documentElement.lang === "en";
        const nameEl = document.getElementById("patientName");
        const phoneEl = document.getElementById("patientPhone");
        const srvEl = document.getElementById("serviceSelect");
        const slotEl = document.getElementById("appointmentSlot");
        const notesEl = document.getElementById("bookingNotes");

        if (nameEl) nameEl.value = isEn ? "Omar Khaled" : "عمر خالد";
        if (phoneEl) phoneEl.value = "01091122334";
        if (srvEl) srvEl.value = "التقييم والكشف الأولي";
        if (dateInput) {
          dateInput.value = today;
          if (!dateInput.value) dateInput.type = "text";
          dateInput.value = today;
        }
        if (slotEl) slotEl.value = "10:00 AM - 01:00 PM";
        if (notesEl) notesEl.value = isEn ? "Quick test entry" : "إدخال تجريبي سريع";

        box.className = "feedback-box";
        box.textContent = "";
        syncLiveSummary();
      });
    }

    const showMsg = (type, text) => {
      box.className = `feedback-box is-${type}`;
      box.textContent = text;
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    const handleSubmit = (e) => {
      if (e) e.preventDefault();
      const lang = document.documentElement.lang === "en" ? "en" : "ar";
      const dict = I18N[lang];

      const name = (document.getElementById("patientName")?.value || "").trim();
      const phone = (document.getElementById("patientPhone")?.value || "").trim();
      const service = (document.getElementById("serviceSelect")?.value || "").trim();
      let date = (document.getElementById("appointmentDate")?.value || "").trim();
      const slot = (document.getElementById("appointmentSlot")?.value || "").trim();
      const notes = (document.getElementById("bookingNotes")?.value || "").trim();

      if (!date && autoDateCheck && autoDateCheck.checked) {
        date = today;
        if (dateInput) dateInput.value = today;
      }

      if (!name || !phone || !service || !date || !slot) {
        showMsg("error", dict.errRequired);
        return false;
      }

      if (phone.replace(/\D/g, "").length < 8) {
        showMsg("error", dict.errPhone);
        return false;
      }

      if (date < today) {
        showMsg("error", dict.errPastDate);
        return false;
      }

      const labels = {
        "التقييم والكشف الأولي": {
          ar: "التقييم والكشف الأولي",
          en: "Initial Assessment & Consultation"
        },
        "المتابعة الدورية ومراجعة النتائج": {
          ar: "المتابعة الدورية ومراجعة النتائج",
          en: "Periodic Follow-up & Results Review"
        },
        "الاستشارة الطبية عن بُعد": {
          ar: "الاستشارة الطبية عن بُعد",
          en: "Remote Medical Consultation"
        }
      };

      const picked = labels[service] || { ar: service, en: service };
      const refId = buildCustomerRefId(name);

      const list = readBookings();
      list.unshift({
        id: refId,
        patientName: name,
        phone,
        serviceLabelAr: picked.ar,
        serviceLabelEn: picked.en,
        date,
        slot,
        notes,
        status: "pending",
        createdAt: new Date().toISOString()
      });
      writeBookings(list);

      form.reset();
      if (dateInput) dateInput.min = today;
      syncLiveSummary();
      showMsg("success", `${dict.okPrefix} (${refId}) ${dict.okSuffix}`);
      return false;
    };

    form.addEventListener("submit", handleSubmit);
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleSubmit(e);
      });
    }
  }

  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function boot() {
    seedBookings();
    let savedLang = "ar";
    try {
      savedLang = localStorage.getItem(STORAGE_KEYS.LANG) || "ar";
    } catch (_) {}
    applyLang(savedLang);

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const cur = document.documentElement.lang === "en" ? "en" : "ar";
        applyLang(cur === "ar" ? "en" : "ar");
      });
    }

    initScrollChrome();
    initServiceAutomation();
    initBooking();
    initFaq();
    syncLiveSummary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();