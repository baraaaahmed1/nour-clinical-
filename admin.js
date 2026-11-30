(() => {
  const STORAGE_KEYS = {
    LANG: "noor_clinical_lang_v1",
    BOOKINGS: "noor_clinical_bookings_v1"
  };

  const VALID_STATUSES = ["pending", "confirmed", "completed", "cancelled"];

  const DEFAULT_BOOKINGS = [
    {
      id: "BK-1041",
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
      id: "BK-1042",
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
      id: "BK-1043",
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
      pageTitle: "لوحة التحكم | نور كلينيكال",
      brandName: "نور كلينيكال",
      backToSite: "العودة للموقع",
      navBooking: "حجز موعد",
      adminEyebrow: "إدارة التشغيل والأوتوميشن",
      adminHeading: "جدول الحجوزات وحالات المواعيد",
      adminSubheading:
        "متابعة طلبات الحجز، أتمتة تأكيد المعلّق، وتصدير السجلات بصيغة JSON أو CSV.",
      btnAutoConfirm: "أتمتة تأكيد المعلّق",
      btnExportJson: "تصدير JSON",
      btnExportCsv: "تصدير CSV",
      btnAddSample: "+ حجز تجريبي",
      btnResetDemo: "استعادة الافتراضي",
      statTotal: "إجمالي الحجوزات",
      statPending: "قيد المراجعة",
      statConfirmed: "مؤكدة",
      statCompleted: "مكتملة",
      searchPh: "ابحث بالاسم، رقم الهاتف، أو الكود...",
      fltAll: "الكل",
      stPending: "قيد المراجعة",
      stConfirmed: "مؤكد",
      stCompleted: "مكتمل",
      stCancelled: "ملغي",
      colRef: "الكود",
      colPatient: "المراجع",
      colPhone: "الهاتف",
      colService: "الخدمة",
      colDateTime: "التاريخ والفترة",
      colStatus: "الحالة",
      colActions: "إدارة",
      btnCopy: "نسخ",
      btnCopied: "تم النسخ",
      btnDelete: "حذف",
      emptyBookings: "لا توجد حجوزات مطابقة للبحث أو الفلترة الحالية."
    },
    en: {
      pageTitle: "Admin Panel | Noor Clinical",
      brandName: "Noor Clinical",
      backToSite: "Back to Site",
      navBooking: "Book Now",
      adminEyebrow: "Operations & Automation",
      adminHeading: "Appointments Queue & Status Control",
      adminSubheading:
        "Track incoming requests, auto-confirm pending items, and export JSON or CSV records.",
      btnAutoConfirm: "Auto-Confirm Pending",
      btnExportJson: "Export JSON",
      btnExportCsv: "Export CSV",
      btnAddSample: "+ Sample Booking",
      btnResetDemo: "Reset Default",
      statTotal: "Total Bookings",
      statPending: "Pending Review",
      statConfirmed: "Confirmed",
      statCompleted: "Completed",
      searchPh: "Search by patient, phone, or ID...",
      fltAll: "All",
      stPending: "Pending Review",
      stConfirmed: "Confirmed",
      stCompleted: "Completed",
      stCancelled: "Cancelled",
      colRef: "Ref ID",
      colPatient: "Patient",
      colPhone: "Phone",
      colService: "Service",
      colDateTime: "Date & Window",
      colStatus: "Status",
      colActions: "Manage",
      btnCopy: "Copy",
      btnCopied: "Copied",
      btnDelete: "Delete",
      emptyBookings: "No bookings match the current search or filter."
    }
  };

  let activeFilter = "all";
  let searchQuery = "";

  function normalizeStatus(status) {
    return VALID_STATUSES.includes(status) ? status : "pending";
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
        return DEFAULT_BOOKINGS.map((item) => ({ ...item }));
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return DEFAULT_BOOKINGS.map((item) => ({ ...item }));
      }
      return parsed.map((item) => ({
        ...item,
        status: normalizeStatus(item.status)
      }));
    } catch {
      return DEFAULT_BOOKINGS.map((item) => ({ ...item }));
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
  }

  function getLang() {
    return localStorage.getItem(STORAGE_KEYS.LANG) === "en" ? "en" : "ar";
  }

  function getStatusLabel(status, lang) {
    const dict = I18N[lang];
    switch (normalizeStatus(status)) {
      case "confirmed":
        return dict.stConfirmed;
      case "completed":
        return dict.stCompleted;
      case "cancelled":
        return dict.stCancelled;
      default:
        return dict.stPending;
    }
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportAsJson(list) {
    downloadFile(JSON.stringify(list, null, 2), "noor-clinical-bookings.json", "application/json");
  }

  function exportAsCsv(list) {
    const headers = ["id", "patientName", "phone", "date", "slot", "status", "notes"];
    const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = [headers.join(",")];
    list.forEach((item) => {
      rows.push(headers.map((h) => escapeCell(item[h])).join(","));
    });
    downloadFile("\uFEFF" + rows.join("\n"), "noor-clinical-bookings.csv", "text/csv;charset=utf-8;");
  }

  function renderStats(bookings) {
    const totalEl = document.getElementById("statTotalVal");
    const pendingEl = document.getElementById("statPendingVal");
    const confirmedEl = document.getElementById("statConfirmedVal");
    const completedEl = document.getElementById("statCompletedVal");

    if (totalEl) totalEl.textContent = String(bookings.length);
    if (pendingEl) {
      pendingEl.textContent = String(bookings.filter((b) => b.status === "pending").length);
    }
    if (confirmedEl) {
      confirmedEl.textContent = String(bookings.filter((b) => b.status === "confirmed").length);
    }
    if (completedEl) {
      completedEl.textContent = String(bookings.filter((b) => b.status === "completed").length);
    }
  }

  function renderTable() {
    const lang = getLang();
    const dict = I18N[lang];
    const allBookings = loadBookings();
    renderStats(allBookings);

    const q = searchQuery.trim().toLowerCase();
    const filtered = allBookings.filter((item) => {
      const matchesStatus = activeFilter === "all" || item.status === activeFilter;
      if (!matchesStatus) return false;

      if (!q) return true;
      const serviceText = (
        lang === "en"
          ? item.serviceLabelEn || item.serviceLabelAr
          : item.serviceLabelAr || item.serviceLabelEn
      ).toLowerCase();

      return (
        String(item.id || "").toLowerCase().includes(q) ||
        String(item.patientName || "").toLowerCase().includes(q) ||
        String(item.phone || "").toLowerCase().includes(q) ||
        serviceText.includes(q)
      );
    });

    const tbody = document.getElementById("bookingsTableBody");
    const emptyState = document.getElementById("emptyState");
    if (!tbody || !emptyState) return;

    tbody.textContent = "";

    if (filtered.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";

    filtered.forEach((booking) => {
      const tr = document.createElement("tr");

      const tdRef = document.createElement("td");
      const refSpan = document.createElement("span");
      refSpan.className = "ref-code";
      refSpan.textContent = booking.id || "BK-0000";
      tdRef.appendChild(refSpan);

      const tdPatient = document.createElement("td");
      const nameStrong = document.createElement("strong");
      nameStrong.textContent = booking.patientName || "-";
      tdPatient.appendChild(nameStrong);
      if (booking.notes) {
        const notesDiv = document.createElement("div");
        notesDiv.className = "patient-notes";
        notesDiv.textContent = booking.notes;
        tdPatient.appendChild(notesDiv);
      }

      const tdPhone = document.createElement("td");
      tdPhone.dir = "ltr";
      tdPhone.style.textAlign = "start";
      tdPhone.textContent = booking.phone || "-";

      const tdService = document.createElement("td");
      tdService.textContent =
        lang === "en"
          ? booking.serviceLabelEn || booking.serviceLabelAr || "-"
          : booking.serviceLabelAr || booking.serviceLabelEn || "-";

      const tdDate = document.createElement("td");
      const dateDiv = document.createElement("div");
      dateDiv.textContent = booking.date || "-";
      const slotSmall = document.createElement("small");
      slotSmall.className = "slot-sub";
      slotSmall.textContent = booking.slot || "-";
      tdDate.append(dateDiv, slotSmall);

      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      const st = normalizeStatus(booking.status);
      badge.className = `status-badge st-${st}`;
      badge.textContent = getStatusLabel(st, lang);
      tdStatus.appendChild(badge);

      const tdActions = document.createElement("td");
      const controls = document.createElement("div");
      controls.className = "row-controls";

      const select = document.createElement("select");
      select.className = "status-select";
      select.setAttribute("aria-label", "Change booking status");

      VALID_STATUSES.forEach((statusOption) => {
        const opt = document.createElement("option");
        opt.value = statusOption;
        opt.textContent = getStatusLabel(statusOption, lang);
        if (statusOption === st) opt.selected = true;
        select.appendChild(opt);
      });

      select.addEventListener("change", () => {
        const nextStatus = normalizeStatus(select.value);
        const updated = loadBookings().map((b) =>
          b.id === booking.id ? { ...b, status: nextStatus } : b
        );
        saveBookings(updated);
        renderTable();
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-row-btn";
      copyBtn.textContent = dict.btnCopy;
      copyBtn.addEventListener("click", () => {
        const summary = `${booking.id} | ${booking.patientName} | ${booking.phone} | ${booking.date}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).catch(() => {});
        }
        copyBtn.textContent = dict.btnCopied;
        setTimeout(() => {
          copyBtn.textContent = dict.btnCopy;
        }, 1200);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-btn";
      delBtn.textContent = dict.btnDelete;
      delBtn.addEventListener("click", () => {
        const updated = loadBookings().filter((b) => b.id !== booking.id);
        saveBookings(updated);
        renderTable();
      });

      controls.append(select, copyBtn, delBtn);
      tdActions.appendChild(controls);

      tr.append(tdRef, tdPatient, tdPhone, tdService, tdDate, tdStatus, tdActions);
      tbody.appendChild(tr);
    });
  }

  function applyLanguage(lang) {
    const normalized = lang === "en" ? "en" : "ar";
    const dict = I18N[normalized];

    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    const langLabel = document.getElementById("langLabel");
    if (langLabel) {
      langLabel.textContent = normalized === "ar" ? "EN" : "AR";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-placeholder-key]").forEach((el) => {
      const key = el.getAttribute("data-placeholder-key");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    localStorage.setItem(STORAGE_KEYS.LANG, normalized);
    renderTable();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(getLang());

    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        const next = getLang() === "ar" ? "en" : "ar";
        applyLanguage(next);
      });
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderTable();
      });
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeFilter = btn.getAttribute("data-filter") || "all";
        renderTable();
      });
    });

    const autoConfirmBtn = document.getElementById("autoConfirmBtn");
    if (autoConfirmBtn) {
      autoConfirmBtn.addEventListener("click", () => {
        const updated = loadBookings().map((b) =>
          b.status === "pending" ? { ...b, status: "confirmed" } : b
        );
        saveBookings(updated);
        renderTable();
      });
    }

    const exportJsonBtn = document.getElementById("exportJsonBtn");
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener("click", () => {
        exportAsJson(loadBookings());
      });
    }

    const exportCsvBtn = document.getElementById("exportCsvBtn");
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener("click", () => {
        exportAsCsv(loadBookings());
      });
    }

    const addSampleBtn = document.getElementById("addSampleBtn");
    if (addSampleBtn) {
      addSampleBtn.addEventListener("click", () => {
        const list = loadBookings();
        const code = `BK-${Math.floor(1050 + Math.random() * 8900)}`;

        const sample = {
          id: code,
          patientName: getLang() === "en" ? "Nadia Mansour" : "نادية منصور",
          phone: "01066778899",
          serviceLabelAr: "التقييم والكشف الأولي",
          serviceLabelEn: "Initial Assessment & Consultation",
          date: "2026-12-05",
          slot: "10:00 AM - 01:00 PM",
          notes: getLang() === "en" ? "Automated sample" : "حجز تجريبي تلقائي",
          status: "pending",
          createdAt: new Date().toISOString()
        };
        list.unshift(sample);
        saveBookings(list);
        renderTable();
      });
    }

    const resetDemoBtn = document.getElementById("resetDemoBtn");
    if (resetDemoBtn) {
      resetDemoBtn.addEventListener("click", () => {
        saveBookings(DEFAULT_BOOKINGS);
        renderTable();
      });
    }
  });
})();