"use strict";

var CONFIG = {
  social: {
    linkedin: "https://www.linkedin.com/in/sohaib-a-18620b451/",
    facebook: "https://www.facebook.com/profile.php?id=61596647188976",
    x: "https://x.com/SohaibAlShdhly",
    telegram: "https://t.me/SohaibAlshazly",
  },
  /* Local Storage Keys */
  keys: {
    sub: "gradecalc_subjects_v3",
    sec: "gradecalc_sections_v3",
    gr: "gradecalc_grades_v3",
    pp: "gradecalc_passPercent_v3",
    tab: "gradecalc_activeMainTab_v3",
    yr: "gradecalc_activeYear_v3",
    auto: "gradecalc_autosave_sections_v3",
    colors: "gradecalc_table_colors_v3",
    schema: "gradecalc_schema_v3",
    theme: "theme",
  },
  schema: 5,
  sections: ["azhar", "general", "baccalaureate"],
  sectionLabels: {
    azhar: "الأزهر",
    general: "العام",
    baccalaureate: "البكالوريا",
  },
  defaultPassPercent: 50,
  passOnlyPercent: 50,
  tableChunk: 6,
  print: { widthPx: 1062, heightPx: 715, minScale: 0.35 },
  toastMs: 3200,
  years: [
    "prim1",
    "prim2",
    "prim3",
    "prim4",
    "prim5",
    "prim6",
    "prep1",
    "prep2",
    "prep3",
    "year1",
    "year2",
    "year3",
  ],
  ordinals: ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"],
  stageOrder: ["prim", "prep", "year"],
  stages: {
    prim: { label: "الابتدائية", count: 6, word: "الابتدائي" },
    prep: { label: "الإعدادية", count: 3, word: "الإعدادي" },
    year: { label: "الثانوية", count: 3, word: "الثانوي" },
  },
  /* ---------- Colors of table ---------- */
  presets: [
    {
      name: "الافتراضي",
      head: "#5a5a5a",
      headx: "#ffffff",
      cell: "#f2e9a4",
      cellx: "#000000",
      bd: "#000000",
    },
    {
      name: "أزرق",
      head: "#1e40af",
      headx: "#ffffff",
      cell: "#dbeafe",
      cellx: "#000000",
      bd: "#1e3a8a",
    },
    {
      name: "أخضر",
      head: "#166534",
      headx: "#ffffff",
      cell: "#dcfce7",
      cellx: "#000000",
      bd: "#14532d",
    },
    {
      name: "بنفسجي",
      head: "#6b21a8",
      headx: "#ffffff",
      cell: "#f3e8ff",
      cellx: "#000000",
      bd: "#581c87",
    },
    {
      name: "داكن",
      head: "#111827",
      headx: "#ffffff",
      cell: "#d1d5db",
      cellx: "#000000",
      bd: "#000000",
    },
    {
      name: "وردي",
      head: "#9f1239",
      headx: "#ffffff",
      cell: "#ffe4e6",
      cellx: "#000000",
      bd: "#881337",
    },
  ],
};
var K = CONFIG.keys,
  SCHEMA = CONFIG.schema,
  YEARS = CONFIG.years,
  ORD = CONFIG.ordinals,
  STAGES = CONFIG.stages;
var STAGE_KEYS = CONFIG.stageOrder,
  DEFAULT_SECTIONS = CONFIG.sections,
  PRESETS = CONFIG.presets;
function $(s) {
  return document.querySelector(s);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}
function icon(name, size) {
  return (
    '<img src="./images/' +
    name +
    '.svg" alt="" width="' +
    (size || 20) +
    '" height="' +
    (size || 20) +
    '">'
  );
}

/* ---------- Storage ---------- */
function load(k, d) {
  try {
    var v = localStorage.getItem(k);
    return v === null ? d : JSON.parse(v);
  } catch (e) {
    return d;
  }
}
function save(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    console.error("Can't storge items");
  }
}
function drop(k) {
  try {
    localStorage.removeItem(k);
  } catch (e) {}
}

/* ---------- Defualt Syllabus ---------- */
function S(name, max, basic, o) {
  return Object.assign(
    {
      name: name,
      max: max,
      basic: basic !== false,
      passOnly: false,
      passPercent: null,
      hasCoursework: false,
      courseworkMax: 0,
      examMax: 0,
    },
    o || {},
  );
}
function PO(name, pct, max, basic) {
  return S(name, max || 20, basic !== false, {
    passOnly: true,
    passPercent: pct,
  });
}

function generalList(key) {
  var st = key.replace(/\d/, ""),
    n = Number(key.slice(-1));
  if (st === "prim") {
    if (n <= 3)
      return [
        S("اللغة العربية", 60),
        S("اللغة الإنجليزية", 40),
        S("الرياضيات", 40),
        PO("التربية الدينية", 50, 20, false),
        PO("التربية الفنية والموسيقية", 50, 20, false),
      ];
    return [
      S("اللغة العربية", 60),
      S("اللغة الإنجليزية", 40),
      S("الرياضيات", 40),
      S("العلوم", 30),
      S("الدراسات الاجتماعية", 30),
      PO("التربية الدينية", 50, 20, false),
      PO("الحاسب الآلي", 50, 20, false),
    ];
  }
  if (st === "prep")
    return [
      S("اللغة العربية", 60),
      S("اللغة الإنجليزية", 60),
      S("الرياضيات", 60),
      S("العلوم", 60),
      S("الدراسات الاجتماعية", 60),
      S("اللغة الأجنبية الثانية", 20, false),
      PO("التربية الدينية", 50, 20, false),
      PO("الحاسب الآلي", 50, 20, false),
    ];
  if (key === "year1")
    return [
      S("اللغة العربية", 80),
      S("اللغة الإنجليزية", 60),
      S("اللغة الأجنبية الثانية", 40),
      S("الرياضيات", 60),
      S("العلوم المتكاملة", 60),
      S("التاريخ", 40),
      S("الجغرافيا", 40),
      PO("التربية الدينية", 50, 20, false),
      PO("التربية الوطنية", 50, 20, false),
    ];
  /* Sec 2 & 3 */
  return [
    S("اللغة العربية", 80),
    S("اللغة الإنجليزية", 60),
    S("اللغة الأجنبية الثانية", 40),
    PO("التربية الدينية", 50, 20, false),
    PO("التربية الوطنية", 50, 20, false),
  ];
}
function azharList(key) {
  var st = key.replace(/\d/, ""),
    n = Number(key.slice(-1));
  if (st === "prim") {
    if (n <= 3)
      return [
        S("القرآن الكريم", 100),
        S("التربية الإسلامية", 100),
        S("اللغة العربية", 100),
        S("اللغة الإنجليزية", 100),
        S("الرياضيات", 100),
      ];
    return [
      S("القرآن الكريم", 100),
      S("اللغة العربية", 100),
      S("التربية الدينية الاسلامية", 100),
      S("اللغة الإنجليزية", 100),
      S("الرياضيات", 100),
      S("العلوم", 100),
      S("الدراسات الاجتماعية", 100),
      PO("تكنولوجيا المعلومات", 50, 100, false),
    ];
  }
  if (st === "prep")
    return [
      S("القرآن الكريم", 30),
      S("أصول الدين", 50),
      S("الفقه", 25),
      S("اللغة العربية", 50),
      S("اللغة الإنجليزية", 20),
      S("الرياضيات", 30),
      S("العلوم", 20),
      S("الدراسات الاجتماعية", 20),
      S("الثقافة الاسلامية", 10, false),
      PO("التربية الفنية", 50, 10, false),
      PO("الحاسب الآلي", 50, 20, false),
    ];
  return [
    S("القرآن الكريم", 40),
    S("التفسير", 40),
    S("الحديث الشريف", 40),
    S("الفقه", 40),
    S("التوحيد", 40),
    S("النحو", 40),
    S("الصرف", 40),
    S("البلاغة", 40),
    S("الأدب والمطالعة والنصوص", 40),
    S("الإنشاء", 20),
    S("اللغة الإنجليزية", 60),
    S("الثقافة الإسلامية", 20, false),
    PO("اللغة الأجنبية الثانية", 50, 20, false),
  ];
}
function baccList() {
  return [
    S("اللغة العربية", 100),
    S("اللغة الأجنبية الأولى", 100),
    S("التاريخ", 100),
    S("الرياضيات", 100),
    S("العلوم المتكاملة", 100),
    S("الفلسفة والمنطق", 100),
    PO("التربية الدينية", 70, 50, false),
    PO("اللغة الأجنبية الثانية", 50, 50, false),
    PO("البرمجة والذكاء الاصطناعي", 50, 50, false),
  ];
}
function isCustom(id) {
  return DEFAULT_SECTIONS.indexOf(id) === -1;
}
function allowedYears(id) {
  return id === "baccalaureate" ? ["year1"] : isCustom(id) ? [] : YEARS;
}
function buildSection(id) {
  if (isCustom(id)) return [];
  var out = {};
  allowedYears(id).forEach(function (k) {
    out[k] =
      id === "azhar"
        ? azharList(k)
        : id === "general"
          ? generalList(k)
          : baccList();
  });
  return out;
}

/* ---------- Status ---------- */
if (load(K.schema, 0) !== SCHEMA) {
  drop(K.sub);
  drop(K.gr);
  save(K.schema, SCHEMA);
} /* ---------- Load old data ---------- */
var sections = load(K.sec, null);
if (!Array.isArray(sections) || !sections.length)
  sections = DEFAULT_SECTIONS.slice();
var subjects = load(K.sub, null) || {};
sections.forEach(function (id) {
  if (
    isCustom(id)
      ? !Array.isArray(subjects[id])
      : !subjects[id] || Array.isArray(subjects[id])
  )
    subjects[id] = buildSection(id);
  allowedYears(id).forEach(function (k) {
    if (!Array.isArray(subjects[id][k]))
      subjects[id][k] =
        id === "azhar"
          ? azharList(k)
          : id === "general"
            ? generalList(k)
            : baccList();
  });
});
var grades = load(K.gr, {});
var passPercent = Number(load(K.pp, CONFIG.defaultPassPercent));
if (!isFinite(passPercent)) passPercent = CONFIG.defaultPassPercent;
var activeTab = load(K.tab, sections[0]);
if (sections.indexOf(activeTab) === -1) activeTab = sections[0];
var activeYear = load(K.yr, "year1");
if (YEARS.indexOf(activeYear) === -1) activeYear = "year1";
if (!isCustom(activeTab) && allowedYears(activeTab).indexOf(activeYear) === -1)
  activeYear = allowedYears(activeTab)[0];
var autoSave = load(K.auto, true);
var tableColors = normalizeColors(load(K.colors, null));
var backup = null;

function persistAll() {
  save(K.sub, subjects);
  save(K.sec, sections);
  save(K.gr, grades);
  save(K.pp, passPercent);
  save(K.tab, activeTab);
  save(K.yr, activeYear);
}
function sectionLabel(id) {
  return CONFIG.sectionLabels[id] || id;
}
function yearLabel(k) {
  var st = k.replace(/\d/, "");
  return "الصف " + ORD[Number(k.slice(-1)) - 1] + " " + STAGES[st].word;
}
function curList() {
  return isCustom(activeTab)
    ? subjects[activeTab]
    : subjects[activeTab][activeYear];
}
function gKey() {
  return activeTab + "-" + (isCustom(activeTab) ? "flat" : activeYear);
}
function getGrades() {
  if (!grades[gKey()]) grades[gKey()] = [];
  return grades[gKey()];
}
function placeLabel() {
  return isCustom(activeTab)
    ? sectionLabel(activeTab)
    : sectionLabel(activeTab) + " - " + yearLabel(activeYear);
}

/* ---------- UI Tools ---------- */
/* ---------- Modals Layers: modal < pick < dialog ---------- */
var LAYERS = {
  modal: ["#overlay", "#modal"],
  pick: ["#pickOverlay", "#pick"],
  dialog: ["#dialogOverlay", "#dialog"],
};
var dialogBackdropCloses = true;
function openLayer(name, html) {
  $(LAYERS[name][1]).innerHTML = html;
  $(LAYERS[name][0]).hidden = false;
  var f = $(LAYERS[name][1]).querySelector("input,button");
  if (f) f.focus();
}
function closeLayer(name) {
  $(LAYERS[name][0]).hidden = true;
  $(LAYERS[name][1]).innerHTML = "";
}
function layerOpen(name) {
  return !$(LAYERS[name][0]).hidden;
}
function openModal(html) {
  openLayer("modal", html);
}
function closeModal() {
  closeLayer("modal");
}

/* ---------- Fast Notification For Instantaneus Input Alarming ---------- */
var toastTimer;
function toast(msg) {
  var t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    t.hidden = true;
  }, CONFIG.toastMs);
}
function notify(msg) {
  dialogBackdropCloses = true;
  openLayer(
    "dialog",
    "<h3>تنبيه</h3><p>" +
      esc(msg) +
      '</p><div class="actions"><button class="btn" type="button" data-close>حسناً</button></div>',
  );
}
function confirmBox(msg, onYes, yesLabel) {
  dialogBackdropCloses = false;
  openLayer(
    "dialog",
    "<h3>تأكيد</h3><p>" +
      esc(msg) +
      '</p><div class="actions"><button class="btn danger" type="button" id="dYes">' +
      (yesLabel || "تأكيد") +
      '</button><button class="btn ghost" type="button" data-close>إلغاء</button></div>',
  );
  $("#dYes").addEventListener("click", function () {
    closeLayer("dialog");
    onYes();
  });
}
function num(v) {
  if (v === "" || v === null || v === undefined) return null;
  var n = Number(v);
  return isFinite(n) ? n : null;
}
function fmt(n) {
  return (Math.round(n * 100) / 100).toLocaleString("ar-EG");
}

/* ---------- Show ---------- */
function renderTabs() {
  $("#mainTabs").innerHTML = sections
    .map(function (id) {
      return (
        '<button class="tab" role="tab" type="button" data-sec="' +
        esc(id) +
        '" aria-selected="' +
        (id === activeTab) +
        '">' +
        esc(sectionLabel(id)) +
        "</button>"
      );
    })
    .join("");
}
function renderContext() {
  $("#ctxText").textContent = placeLabel();
  $("#changeYearBtn").hidden = isCustom(activeTab);
}
function subjectPass(s) {
  return s.passPercent !== null && s.passPercent !== undefined
    ? s.passPercent
    : s.passOnly
      ? CONFIG.passOnlyPercent
      : passPercent;
}
function obtained(i) {
  var s = curList()[i],
    g = getGrades()[i];
  if (s.hasCoursework)
    return g &&
      typeof g === "object" &&
      num(g.coursework) !== null &&
      num(g.exam) !== null
      ? g.coursework + g.exam
      : null;
  return typeof g === "number" ? g : null;
}
function renderSubjects() {
  var list = curList(),
    g = getGrades(),
    html = "";
  if (!list.length)
    html =
      '<p class="empty">لا توجد مواد في هذا ' +
      (isCustom(activeTab) ? "القسم" : "الصف") +
      " حتى الآن. أضف مادة للبدء.</p>";
  list.forEach(function (s, i) {
    var hints = [];
    if (s.passOnly)
      hints.push(
        "مادة نجاح ورسوب فقط (النجاح " +
          subjectPass(s) +
          "%)، لا تدخل في المجموع",
      );
    if (s.hasCoursework) hints.push("تتضمن أعمال السنة");
    var inputs;
    if (s.hasCoursework) {
      var v = g[i] && typeof g[i] === "object" ? g[i] : {};
      inputs =
        '<input type="number" inputmode="decimal" min="0" max="' +
        s.courseworkMax +
        '" step="any" placeholder="الأعمال من ' +
        s.courseworkMax +
        '" aria-label="أعمال السنة" data-i="' +
        i +
        '" data-p="coursework" value="' +
        (v.coursework === null || v.coursework === undefined
          ? ""
          : v.coursework) +
        '">' +
        '<input type="number" inputmode="decimal" min="0" max="' +
        s.examMax +
        '" step="any" placeholder="الامتحان من ' +
        s.examMax +
        '" aria-label="الامتحان" data-i="' +
        i +
        '" data-p="exam" value="' +
        (v.exam === null || v.exam === undefined ? "" : v.exam) +
        '">';
    } else {
      inputs =
        '<input type="number" inputmode="decimal" min="0" max="' +
        s.max +
        '" step="any" placeholder="من ' +
        s.max +
        '" aria-label="درجة ' +
        esc(s.name) +
        '" data-i="' +
        i +
        '" data-p="v" value="' +
        (typeof g[i] === "number" ? g[i] : "") +
        '">';
    }
    var del = s.basic
      ? '<button class="mini" type="button" disabled aria-label="مادة أساسية لا يمكن حذفها">' +
        icon("lock") +
        "</button>"
      : '<button class="mini" type="button" data-act="del" data-i="' +
        i +
        '" aria-label="حذف">' +
        icon("trash-can") +
        "</button>";
    html +=
      '<div class="row" id="row-' +
      i +
      '"><div class="lbl">' +
      esc(s.name) +
      " (" +
      s.max +
      ")" +
      (hints.length ? "<small>" + esc(hints.join(" - ")) + "</small>" : "") +
      "</div>" +
      '<div class="inputs">' +
      inputs +
      '</div><div class="acts"><button class="mini" type="button" data-act="edit" data-i="' +
      i +
      '" aria-label="تعديل">' +
      icon("marker") +
      "</button>" +
      del +
      "</div></div>";
  });
  html +=
    '<div class="toolbar"><button class="btn" type="button" data-act="calc">احسب النسبة</button><button class="btn ghost" type="button" data-act="add">' +
    icon("add") +
    "إضافة مادة</button>" +
    (list.length
      ? '<button class="btn ghost" type="button" data-act="clear">مسح الدرجات</button>'
      : "") +
    "</div>";
  $("#subjectsBox").innerHTML = html;
  list.forEach(function (_, i) {
    colorRow(i);
  });
}
function colorRow(i) {
  var row = $("#row-" + i);
  if (!row) return;
  var s = curList()[i],
    o = obtained(i);
  row.classList.remove("ok");
  row.classList.remove("fail");
  if (o !== null && s.max > 0)
    row.classList.add((o / s.max) * 100 >= subjectPass(s) ? "ok" : "fail");
}

/* ---------- Calculation ---------- */
function compute() {
  var missing = [],
    failed = [],
    total = 0,
    max = 0;
  curList().forEach(function (s, i) {
    var o = obtained(i);
    if (o === null) {
      missing.push(s.name);
      return;
    }
    if (s.passOnly) {
      if ((o / s.max) * 100 < subjectPass(s)) failed.push(s.name);
      return;
    }
    total += o;
    max += s.max;
  });
  return {
    missing: missing,
    failed: failed,
    total: total,
    max: max,
    pct: max ? (total / max) * 100 : 0,
    empty: !curList().length,
  };
}
function estimate(p) {
  return p >= 90
    ? "ممتاز"
    : p >= 75
      ? "جيد جداً"
      : p >= 50
        ? "مقبول"
        : "حاول مرة أخرى";
}
function updateResult(force) {
  var r = compute(),
    box = $("#result");
  if (
    r.empty ||
    (r.missing.length && !force) ||
    (!r.missing.length && !r.max && !force)
  ) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  if (r.missing.length) {
    $("#resTotal").textContent = "غير مكتمل";
    $("#resMsg").textContent = "أدخل درجات جميع المواد أولاً";
    $("#resBar").style.width = "0";
    $("#resNote").textContent = "المواد الناقصة: " + r.missing.join("، ");
    return;
  }
  $("#resTotal").textContent =
    fmt(r.total) + " من " + fmt(r.max) + " = " + fmt(r.pct) + "%";
  $("#resMsg").textContent = estimate(r.pct);
  $("#resBar").style.width = Math.min(100, r.pct) + "%";
  $("#resNote").textContent = r.failed.length
    ? "لم تحقق حد النجاح في: " + r.failed.join("، ")
    : "";
}

/* ---------- Marks Input ---------- */
function onInput(e) {
  var el = e.target;
  if (!el.matches || !el.matches("input[data-i]")) return;
  var i = Number(el.getAttribute("data-i")),
    s = curList()[i],
    p = el.getAttribute("data-p");
  var lim =
    p === "coursework" ? s.courseworkMax : p === "exam" ? s.examMax : s.max;
  var v = num(el.value);
  if (v !== null && v < 0) {
    toast("لا يمكن إدخال قيمة سالبة.");
    v = null;
    el.value = "";
  }
  if (v !== null && v > lim) {
    toast("الدرجة القصوى لهذا الحقل هي " + lim + ".");
    v = lim;
    el.value = lim;
  }
  var g = getGrades();
  if (p === "v") {
    g[i] = v;
  } else {
    var o = g[i] && typeof g[i] === "object" ? g[i] : {};
    o[p] = v;
    g[i] = o;
  }
  save(K.gr, grades);
  colorRow(i);
  updateResult(false);
}

/* ---------- Subject Modal ---------- */
function subjectModal(i) {
  var isNew = i === null,
    s = isNew ? S("", 100, false) : curList()[i];
  openModal(
    "<h3>" +
      (isNew ? "إضافة مادة" : "تعديل المادة") +
      "</h3>" +
      '<div class="field"><label for="fName">اسم المادة</label><input id="fName" type="text" value="' +
      esc(s.name) +
      '"' +
      (s.basic ? " disabled" : "") +
      "></div>" +
      '<div class="field"><label for="fMax">الدرجة العظمى</label><input id="fMax" type="number" min="1" step="any" value="' +
      s.max +
      '"></div>' +
      '<div class="field"><label for="fPass">نسبة النجاح % (اتركها فارغة لاستخدام العامة)</label><input id="fPass" type="number" min="0" max="100" step="any" value="' +
      (s.passPercent === null ? "" : s.passPercent) +
      '"></div>' +
      '<div class="field"><label for="fPO">مادة نجاح ورسوب فقط (لا تدخل في المجموع)</label><input id="fPO" type="checkbox"' +
      (s.passOnly ? " checked" : "") +
      "></div>" +
      '<div class="field"><label for="fCW">تتضمن أعمال السنة</label><input id="fCW" type="checkbox"' +
      (s.hasCoursework ? " checked" : "") +
      "></div>" +
      '<div class="field cw"' +
      (s.hasCoursework ? "" : " hidden") +
      '><label for="fCWM">درجة أعمال السنة</label><input id="fCWM" type="number" min="0" step="any" value="' +
      (s.courseworkMax || "") +
      '"></div>' +
      '<div class="field cw"' +
      (s.hasCoursework ? "" : " hidden") +
      '><label for="fEXM">درجة الامتحان</label><input id="fEXM" type="number" min="0" step="any" value="' +
      (s.examMax || "") +
      '"></div>' +
      '<div class="actions"><button class="btn" type="button" id="saveSubj">حفظ</button><button class="btn ghost" type="button" data-close>إلغاء</button></div>',
  );
  $("#fCW").addEventListener("change", function (e) {
    var d = document.querySelectorAll(".modal .cw");
    for (var n = 0; n < d.length; n++) d[n].hidden = !e.target.checked;
  });
  $("#saveSubj").addEventListener("click", function () {
    var name = $("#fName").value.replace(/^\s+|\s+$/g, ""),
      max = num($("#fMax").value),
      pp = num($("#fPass").value),
      cw = $("#fCW").checked,
      cwm = 0,
      exm = 0;
    if (!name) return notify("يرجى إدخال اسم المادة.");
    if (max === null || max <= 0)
      return notify("يرجى إدخال درجة عظمى صحيحة أكبر من صفر.");
    if (pp !== null && (pp < 0 || pp > 100))
      return notify("نسبة النجاح يجب أن تكون بين 0 و100.");
    if (cw) {
      cwm = num($("#fCWM").value);
      exm = num($("#fEXM").value);
      if (cwm === null || exm === null || cwm <= 0 || exm <= 0)
        return notify("أدخل درجتي أعمال السنة والامتحان بقيمة أكبر من صفر.");
      if (Math.abs(cwm + exm - max) > 1e-9)
        return notify(
          "مجموع أعمال السنة والامتحان يجب أن يساوي الدرجة العظمى.",
        );
    }
    var upd = Object.assign({}, s, {
      name: name,
      max: max,
      passPercent: pp,
      passOnly: $("#fPO").checked,
      hasCoursework: cw,
      courseworkMax: cwm,
      examMax: exm,
    });
    if (isNew) {
      curList().push(upd);
    } else {
      if (s.hasCoursework !== cw || s.max !== max) getGrades()[i] = null;
      curList()[i] = upd;
    }
    persistAll();
    closeModal();
    renderSubjects();
    updateResult(false);
  });
}
function deleteSubject(i) {
  var s = curList()[i];
  if (s.basic) return;
  confirmBox(
    "هل تريد حذف مادة «" + s.name + "»؟",
    function () {
      curList().splice(i, 1);
      getGrades().splice(i, 1);
      persistAll();
      renderSubjects();
      updateResult(false);
    },
    "حذف",
  );
}

/* ---------- Modal Of Grades Choice ---------- */
function stagesFor(secId) {
  return STAGE_KEYS.filter(function (st) {
    return allowedYears(secId).some(function (k) {
      return k.indexOf(st) === 0;
    });
  });
}
function pickButtons(items, attr, labelFn) {
  return items
    .map(function (k) {
      return (
        '<button class="btn" type="button" ' +
        attr +
        '="' +
        k +
        '">' +
        labelFn(k) +
        "</button>"
      );
    })
    .join("");
}
function yearModal(secId, stage) {
  var stages = stagesFor(secId),
    single = stages.length === 1;
  if (!stage && single) stage = stages[0];
  if (!stage) {
    openLayer(
      "pick",
      "<h3>اختر المرحلة - " +
        esc(sectionLabel(secId)) +
        '</h3><div class="choices">' +
        pickButtons(stages, "data-stage", function (k) {
          return STAGES[k].label;
        }) +
        '</div><div class="actions"><button class="btn ghost" type="button" data-close>إلغاء</button></div>',
    );
  } else {
    var ys = allowedYears(secId).filter(function (k) {
      return k.indexOf(stage) === 0;
    });
    openLayer(
      "pick",
      "<h3>اختر الصف - " +
        esc(sectionLabel(secId)) +
        '</h3><div class="choices">' +
        pickButtons(ys, "data-year", yearLabel) +
        '</div><div class="actions">' +
        (single
          ? ""
          : '<button class="btn ghost" type="button" data-back>رجوع</button>') +
        '<button class="btn ghost" type="button" data-close>إلغاء</button></div>',
    );
  }
  var m = $("#pick"),
    i,
    b;
  b = m.querySelectorAll("[data-stage]");
  for (i = 0; i < b.length; i++)
    b[i].addEventListener("click", function (e) {
      yearModal(secId, e.currentTarget.getAttribute("data-stage"));
    });
  b = m.querySelectorAll("[data-year]");
  for (i = 0; i < b.length; i++)
    b[i].addEventListener("click", function (e) {
      activeTab = secId;
      activeYear = e.currentTarget.getAttribute("data-year");
      save(K.tab, activeTab);
      save(K.yr, activeYear);
      closeLayer("pick");
      renderAll();
      refreshSettingsYear();
    });
  var back = m.querySelector("[data-back]");
  if (back)
    back.addEventListener("click", function () {
      yearModal(secId);
    });
}
function selectSection(id) {
  if (id === activeTab) return;
  if (isCustom(id)) {
    activeTab = id;
    save(K.tab, activeTab);
    renderAll();
  } else yearModal(id);
}

/* ---------- Table Colors ---------- */
function readable(hex) {
  var h = String(hex).replace("#", "");
  if (h.length === 3)
    h =
      h.charAt(0) +
      h.charAt(0) +
      h.charAt(1) +
      h.charAt(1) +
      h.charAt(2) +
      h.charAt(2);
  var r = parseInt(h.substr(0, 2), 16),
    g = parseInt(h.substr(2, 2), 16),
    b = parseInt(h.substr(4, 2), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 140 ? "#000000" : "#ffffff";
}
/* Mix Saved Colors With Defualt */
function normalizeColors(c) {
  var d = PRESETS[0],
    o = {};
  c = c || {};
  o.head = c.head || d.head;
  o.cell = c.cell || d.cell;
  o.bd = c.bd || d.bd;
  o.headx = c.headx || (c.head ? readable(c.head) : d.headx);
  o.cellx = c.cellx || (c.cell ? readable(c.cell) : d.cellx);
  return o;
}
function applyTableColors() {
  var targets = [$("#tablePrintArea"), $("#tPrev")],
    i,
    a;
  for (i = 0; i < targets.length; i++) {
    if (!targets[i]) continue;
    a = targets[i].style;
    a.setProperty("--t-head", tableColors.head);
    a.setProperty("--t-headx", tableColors.headx);
    a.setProperty("--t-cell", tableColors.cell);
    a.setProperty("--t-cellx", tableColors.cellx);
    a.setProperty("--t-bd", tableColors.bd);
  }
}
function setColors(c) {
  tableColors = normalizeColors(c);
  applyTableColors();
  commitIfAuto();
}

/* ---------- Settings & Sections ---------- */
function snapshot() {
  return JSON.stringify({
    sections: sections,
    subjects: subjects,
    grades: grades,
    passPercent: passPercent,
    colors: tableColors,
  });
}
function persistSettings() {
  persistAll();
  save(K.colors, tableColors);
}
function commitIfAuto() {
  if (autoSave) persistSettings();
} /* Auto Saving */
function settingsOpen() {
  return layerOpen("modal") && !!$("#sActions");
}
function actionsHtml() {
  return autoSave
    ? '<button class="btn" type="button" id="sDone">تم</button>'
    : '<button class="btn" type="button" id="sSave">حفظ الإعدادات</button><button class="btn ghost" type="button" id="sCancel">إلغاء</button>';
}
function readPass() {
  var p = num($("#sPass").value);
  return p !== null && p >= 0 && p <= 100 ? p : null;
}
function fixActiveAfterRestore() {
  if (sections.indexOf(activeTab) === -1) activeTab = sections[0];
  if (
    !isCustom(activeTab) &&
    allowedYears(activeTab).indexOf(activeYear) === -1
  )
    activeYear = allowedYears(activeTab)[0];
}
function finishSettings(persist) {
  var p = readPass();
  if (p === null) return notify("نسبة النجاح يجب أن تكون بين 0 و100.");
  passPercent = p;
  if (persist) persistSettings();
  backup = null;
  closeModal();
  renderAll();
}
function cancelSettings() {
  if (backup) {
    var b = JSON.parse(backup);
    sections = b.sections;
    subjects = b.subjects;
    grades = b.grades;
    passPercent = b.passPercent;
    tableColors = b.colors;
    fixActiveAfterRestore();
    applyTableColors();
  }
  backup = null;
  closeModal();
  renderAll();
}
function closeSettings() {
  if (autoSave) finishSettings(true);
  else cancelSettings();
}
function bindActions() {
  var d = $("#sDone"),
    s = $("#sSave"),
    c = $("#sCancel");
  if (d)
    d.addEventListener("click", function () {
      finishSettings(true);
    });
  if (s)
    s.addEventListener("click", function () {
      finishSettings(true);
    });
  if (c) c.addEventListener("click", cancelSettings);
}
function refreshSettingsYear() {
  var r = $("#yrText");
  if (!r) return;
  r.textContent = "الحالي: " + placeLabel();
  $("#sYear").hidden = isCustom(activeTab);
}
function setColorInputs(c) {
  $("#cHead").value = c.head;
  $("#cHeadX").value = c.headx;
  $("#cCell").value = c.cell;
  $("#cCellX").value = c.cellx;
  $("#cBd").value = c.bd;
}
function readColorInputs() {
  return {
    head: $("#cHead").value,
    headx: $("#cHeadX").value,
    cell: $("#cCell").value,
    cellx: $("#cCellX").value,
    bd: $("#cBd").value,
  };
}
function toggleAutoSave(btn) {
  autoSave = !autoSave;
  save(K.auto, autoSave);
  btn.classList.toggle("on", autoSave);
  btn.setAttribute("aria-checked", autoSave);
  if (autoSave) {
    var p = readPass();
    if (p !== null) passPercent = p;
    persistSettings();
    backup = null;
  } else backup = snapshot();
  $("#sActions").innerHTML = actionsHtml();
  bindActions();
}
function settingsModal() {
  openModal(
    "<h3>الإعدادات</h3>" +
      '<div class="field"><label for="sPass">نسبة النجاح العامة %</label><input id="sPass" type="number" min="0" max="100" step="any" value="' +
      passPercent +
      '"></div>' +
      '<div class="field" id="yrRow"><span id="yrText">الحالي: ' +
      esc(placeLabel()) +
      '</span><button class="btn ghost" type="button" id="sYear"' +
      (isCustom(activeTab) ? " hidden" : "") +
      ">تغيير الصف الحالي</button></div>" +
      '<h3>الأقسام</h3><div id="secList"></div>' +
      '<div class="field"><input id="newSec" type="text" maxlength="30" placeholder="اسم القسم الجديد" style="-webkit-flex:1;flex:1;width:auto"><button class="btn" type="button" id="addSec" aria-label="إضافة قسم" style="margin-right:6px">' +
      icon("add") +
      "</button></div>" +
      '<div class="field"><label>حفظ الإعدادات تلقائياً</label><button class="on-off-btn' +
      (autoSave ? " on" : "") +
      '" id="autoBtn" type="button" role="switch" aria-checked="' +
      autoSave +
      '" aria-label="حفظ الإعدادات تلقائياً"></button></div>' +
      "<h3>ألوان الجدول</h3>" +
      '<table class="tprev" id="tPrev"><tr><th>المادة</th><th>الدرجة</th></tr><tr><td>معاينة</td><td>٩٠</td></tr></table>' +
      '<div class="swatches">' +
      PRESETS.map(function (p, n) {
        return (
          '<button type="button" class="swatch" data-preset="' +
          n +
          '" title="' +
          p.name +
          '" aria-label="' +
          p.name +
          '" style="background:' +
          p.cell +
          ";border-color:" +
          p.head +
          '"></button>'
        );
      }).join("") +
      "</div>" +
      '<div class="field"><label for="cHead">لون خلفية الرأس</label><input id="cHead" type="color" value="' +
      tableColors.head +
      '"></div>' +
      '<div class="field"><label for="cHeadX">لون نص الرأس</label><input id="cHeadX" type="color" value="' +
      tableColors.headx +
      '"></div>' +
      '<div class="field"><label for="cCell">لون خلفية الخلايا</label><input id="cCell" type="color" value="' +
      tableColors.cell +
      '"></div>' +
      '<div class="field"><label for="cCellX">لون نص الخلايا</label><input id="cCellX" type="color" value="' +
      tableColors.cellx +
      '"></div>' +
      '<div class="field"><label for="cBd">لون الحدود</label><input id="cBd" type="color" value="' +
      tableColors.bd +
      '"></div>' +
      '<div class="field"><button class="btn ghost" type="button" id="cReset">إعادة الافتراضي</button></div>' +
      '<div class="actions" id="sActions">' +
      actionsHtml() +
      "</div>",
  );
  drawSecList();
  applyTableColors();
  bindActions();
  $("#sYear").addEventListener("click", function () {
    yearModal(activeTab);
  });
  $("#addSec").addEventListener("click", addSection);
  $("#newSec").addEventListener("keydown", function (e) {
    if (e.key === "Enter") addSection();
  });
  $("#sPass").addEventListener("input", function () {
    var p = readPass();
    if (autoSave && p !== null) {
      passPercent = p;
      commitIfAuto();
    }
  });
  $("#autoBtn").addEventListener("click", function (e) {
    toggleAutoSave(e.currentTarget);
  });
  var pb = document.querySelectorAll("[data-preset]"),
    n;
  for (n = 0; n < pb.length; n++)
    pb[n].addEventListener("click", function (e) {
      var p = PRESETS[Number(e.currentTarget.getAttribute("data-preset"))];
      setColors(p);
      setColorInputs(p);
    });
  ["cHead", "cHeadX", "cCell", "cCellX", "cBd"].forEach(function (id) {
    $("#" + id).addEventListener("input", function () {
      setColors(readColorInputs());
    });
  });
  $("#cReset").addEventListener("click", function () {
    setColors(PRESETS[0]);
    setColorInputs(PRESETS[0]);
    toast("أُعيدت ألوان الجدول إلى الافتراضية.");
  });
}
function drawSecList() {
  $("#secList").innerHTML = sections
    .map(function (id, n) {
      return (
        '<div class="sec-item"><span>' +
        esc(sectionLabel(id)) +
        "</span>" +
        (sections.length > 1
          ? '<button class="mini" type="button" data-delsec="' +
            n +
            '" aria-label="حذف القسم">' +
            icon("trash-can") +
            "</button>"
          : "") +
        "</div>"
      );
    })
    .join("");
  var b = document.querySelectorAll("[data-delsec]"),
    i;
  for (i = 0; i < b.length; i++)
    b[i].addEventListener("click", function (e) {
      deleteSection(Number(e.currentTarget.getAttribute("data-delsec")));
    });
}
function addSection() {
  var name = $("#newSec").value.replace(/^\s+|\s+$/g, "");
  if (!name) return notify("يرجى إدخال اسم القسم.");
  var labels = DEFAULT_SECTIONS.map(sectionLabel);
  if (sections.indexOf(name) !== -1 || labels.indexOf(name) !== -1)
    return notify("اسم القسم مستخدم بالفعل.");
  sections.push(name);
  subjects[name] = [];
  $("#newSec").value = "";
  drawSecList();
  commitIfAuto();
  if (autoSave) renderTabs();
}
function deleteSection(n) {
  if (sections.length <= 1) return;
  var id = sections[n];
  confirmBox(
    "هل تريد حذف قسم «" + sectionLabel(id) + "» وجميع بياناته؟",
    function () {
      sections.splice(n, 1);
      delete subjects[id];
      Object.keys(grades).forEach(function (k) {
        if (k.indexOf(id + "-") === 0) delete grades[k];
      });
      if (activeTab === id) {
        activeTab = sections[0];
        fixActiveAfterRestore();
      }
      drawSecList();
      refreshSettingsYear();
      commitIfAuto();
      if (autoSave) renderAll();
    },
    "حذف",
  );
}

/* ---------- Helping ---------- */
function helpModal() {
  openModal(
    '<h3>دليل الاستخدام</h3><div class="help">' +
      "<p><b>المراحل والصفوف:</b> اختر القسم ثم المرحلة والصف. قسم البكالوريا يتضمن الصف الأول الثانوي فقط، أما الأقسام التي تضيفها فتعرض قائمة مواد واحدة مباشرة دون اختيار صف.</p>" +
      "<p><b>أنواع المواد:</b></p><ul><li>مادة عادية: تدخل في المجموع.</li><li>مادة أساسية: اسمها مقفل ولا تُحذف، ويمكن تعديل درجتها ونسبة نجاحها وأعمال السنة.</li><li>مادة نجاح ورسوب: لا تدخل في المجموع ولها نسبة نجاح خاصة.</li></ul>" +
      "<p><b>أعمال السنة:</b> فعّلها من نافذة التعديل على أن يساوي مجموع درجتي الأعمال والامتحان الدرجة العظمى، ويلزم إدخال القيمتين.</p>" +
      "<p><b>الحفظ التلقائي للأقسام:</b> عند تفعيله تُحفظ إضافة الأقسام وحذفها فوراً، وعند إيقافه تُحفظ بعد الضغط على «حفظ الإعدادات».</p>" +
      "<p><b>ألوان الجدول:</b> اختر لوناً جاهزاً أو خصّص الألوان من الإعدادات، وتنطبق على الطباعة وصورة الجدول.</p>" +
      "<p><b>التصدير:</b> يمكنك مشاركة النتيجة كصورة، أو طباعة الجدول، أو حفظه كصورة.</p>" +
      "<p><b>الخصوصية:</b> جميع البيانات محفوظة على جهازك فقط.</p></div>" +
      '<div class="actions"><button class="btn" type="button" data-close>إغلاق</button></div>',
  );
}

/* ---------- Exporting & Printing ---------- */
function downloadBlob(blob, name) {
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () {
    URL.revokeObjectURL(a.href);
  }, 2000);
}
function toBlob(canvas) {
  return new Promise(function (res) {
    if (canvas.toBlob) {
      canvas.toBlob(res, "image/png");
      return;
    }
    var d = atob(canvas.toDataURL("image/png").split(",")[1]),
      u = new Uint8Array(d.length),
      i;
    for (i = 0; i < d.length; i++) u[i] = d.charCodeAt(i);
    res(new Blob([u], { type: "image/png" }));
  });
}
function shot(el, opts) {
  if (typeof html2canvas !== "function") {
    notify("تعذر تحميل مكتبة التصدير.");
    return Promise.reject(new Error("no html2canvas"));
  }
  return html2canvas(
    el,
    Object.assign({ scale: 2, useCORS: true, logging: false }, opts || {}),
  );
}
function withResultExport(fn) {
  var res = $("#result"),
    title = $("#resTitle"),
    maj = $("#majmou"),
    t0 = title.textContent,
    m0 = maj.textContent;
  function restore() {
    title.textContent = t0;
    maj.textContent = m0;
    res.classList.remove("capturing");
    document.body.classList.remove("exporting-image");
  }
  res.classList.add("capturing");
  document.body.classList.add("exporting-image");
  title.textContent = "نتيجتي";
  maj.textContent = "مجموعي";
  return fn().then(
    function (v) {
      restore();
      return v;
    },
    function (e) {
      restore();
      throw e;
    },
  );
}
function shareImage() {
  if ($("#result").hidden || compute().missing.length)
    return notify("أكمل إدخال الدرجات أولاً.");
  withResultExport(function () {
    return shot($("#result"), {
      backgroundColor: window.getComputedStyle(document.body).backgroundColor,
    }).then(toBlob);
  })
    .then(function (blob) {
      if (!blob) return;
      var file = null;
      try {
        file = new File([blob], "my-result.png", { type: "image/png" });
      } catch (e) {
        file = null;
      }
      if (
        file &&
        navigator.canShare &&
        navigator.share &&
        navigator.canShare({ files: [file] })
      ) {
        return navigator
          .share({ files: [file], title: "نتيجتي" })
          .catch(function (err) {
            if (!err || err.name !== "AbortError")
              downloadBlob(blob, "my-result.png");
          });
      }
      downloadBlob(blob, "my-result.png");
    })
    .catch(function () {
      notify("حدث خطأ أثناء إنشاء الصورة.");
    });
}
/* ---------- Marks Table ---------- 
function gradesTableHtml(chunk, start) {
  var h = "",
    g = "",
    m = "",
    k,
    o;
  for (k = 0; k < chunk.length; k++) {
    o = obtained(start + k);
    h += "<th>" + esc(chunk[k].name) + "</th>";
    g += "<td>" + (o === null ? "-" : fmt(o)) + "</td>";
    m += "<td>" + fmt(chunk[k].max) + "</td>";
  }
  return (
    '<table class="grades-table"><tr>' +
    h +
    "</tr><tr>" +
    g +
    "</tr><tr>" +
    m +
    "</tr></table>"
  );
}
function totalTableHtml() {
  var r = compute(),
    ok = !r.missing.length;
  return (
    '<table class="total-table"><tr><th>المجموع</th></tr><tr><td>' +
    (ok ? fmt(r.total) : "-") +
    "</td></tr><tr><td>" +
    (ok ? fmt(r.max) : "-") +
    "</td></tr></table>"
  );
}
function buildTable() {
  var list = curList(),
    c,
    html;
  var date = new Date().toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  html =
    '<h3 class="cap-title">جدول الدرجات</h3><p class="cap-sub">' +
    esc(placeLabel()) +
    " &mdash; " +
    esc(date) +
    "</p>";
  for (c = 0; c < list.length; c += CONFIG.tableChunk)
    html += gradesTableHtml(list.slice(c, c + CONFIG.tableChunk), c);
  $("#tablePrintArea").innerHTML = html + totalTableHtml();
  applyTableColors();
}
function saveTable() {
  if (!curList().length) return notify("لا توجد مواد لحفظها.");
  if ($("#result").hidden || compute().missing.length)
    return notify("أكمل إدخال الدرجات أولاً.");
  buildTable();
  var area = $("#tablePrintArea");
  area.classList.add("cap");
  document.body.classList.add("exporting-image");
  shot(area, { backgroundColor: "#ffffff" })
    .then(toBlob)
    .then(function (blob) {
      downloadBlob(blob, "grades-table.png");
    })
    .catch(function () {
      notify("حدث خطأ أثناء حفظ الجدول.");
    })
    .then(function () {
      area.classList.remove("cap");
      document.body.classList.remove("exporting-image");
    });
}
function fitScale(area) {
  area.classList.add("pm");
  var h = area.scrollHeight;
  area.classList.remove("pm");
  return h > CONFIG.print.heightPx
    ? Math.max(CONFIG.print.minScale, CONFIG.print.heightPx / h)
    : 1;
}
function applyPrintScale(area, s) {
  if (s >= 1) return;
  area.style.width = 100 / s + "%";
  area.style.transformOrigin = "top right";
  area.style.webkitTransform = area.style.transform = "scale(" + s + ")";
  area.style.height = CONFIG.print.heightPx + "px";
  area.style.overflow = "hidden";
}
function resetPrintScale(area) {
  [
    "width",
    "height",
    "overflow",
    "transform",
    "webkitTransform",
    "transformOrigin",
  ].forEach(function (p) {
    area.style[p] = "";
  });
}
function printTable() {
  if (!curList().length) return notify("لا توجد مواد للطباعة.");
  if ($("#result").hidden || compute().missing.length)
    return notify("أكمل إدخال الدرجات أولاً.");
  buildTable();
  var area = $("#tablePrintArea"),
    style = document.createElement("style");
  style.id = "printPageStyle";
  style.textContent = "@page{size:A4 landscape;margin:8mm}";
  document.head.appendChild(style);
  area.classList.add("compact");
  applyPrintScale(area, fitScale(area));
  document.body.classList.add("printing-table-only");
  var done = function () {
    document.body.classList.remove("printing-table-only");
    area.classList.remove("compact");
    resetPrintScale(area);
    if (style.parentNode) style.parentNode.removeChild(style);
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
} */

/* ---------- Marks Table ---------- */
function renderChunk(cells) {
  var r = compute(),
    ok = !r.missing.length;
  var h = "",
    g = "",
    m = "";
  cells.forEach(function (cell) {
    if (cell.total) {
      h += '<th class="total-col">المجموع</th>';
      g += '<td class="total-col">' + (ok ? fmt(r.total) : "-") + "</td>";
      m += '<td class="total-col">' + (ok ? fmt(r.max) : "-") + "</td>";
      return;
    }
    var s = curList()[cell.i],
      o = obtained(cell.i);
    h += "<th>" + esc(s.name) + "</th>";
    g += "<td>" + (o === null ? "-" : fmt(o)) + "</td>";
    m += "<td>" + fmt(s.max) + "</td>";
  });
  return (
    '<table class="grades-table"><tr>' +
    h +
    "</tr><tr>" +
    g +
    "</tr><tr>" +
    m +
    "</tr></table>"
  );
}

function buildTable() {
  var list = curList();
  var date = new Date().toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  var html =
    '<h3 class="cap-title">جدول الدرجات</h3><p class="cap-sub">' +
    esc(placeLabel()) +
    " &mdash; " +
    esc(date) +
    "</p>";

  if (!list.length) {
    $("#tablePrintArea").innerHTML = html;
    return;
  }

  /* ترتيب الخلايا: مواد داخلة في المجموع ← المجموع ← مواد نجاح/رسوب فقط */
  var cells = [];
  list.forEach(function (s, i) {
    if (!s.passOnly) cells.push({ i: i });
  });
  cells.push({ total: true });
  list.forEach(function (s, i) {
    if (s.passOnly) cells.push({ i: i });
  });

  /* التقسيم: CONFIG.tableChunk مادة لكل جدول (افتراضي 6) */
  var chunkSize = Math.max(1, Number(CONFIG.tableChunk) || 6);
  var chunks = [];
  for (var c = 0; c < cells.length; c += chunkSize) {
    chunks.push(cells.slice(c, c + chunkSize));
  }

  /* حماية: لو "المجموع" اتحط لوحده في آخر جدول، نسحب آخر مادة من الجدول السابق */
  if (
    chunks.length > 1 &&
    chunks[chunks.length - 1].length === 1 &&
    chunks[chunks.length - 1][0].total
  ) {
    var prev = chunks[chunks.length - 2];
    if (prev.length > 1) {
      var moved = prev.pop();
      chunks[chunks.length - 1].unshift(moved);
    }
  }

  chunks.forEach(function (ch) {
    html += renderChunk(ch);
  });

  $("#tablePrintArea").innerHTML = html;
  applyTableColors();
}

function saveTable() {
  if (!curList().length) return notify("لا توجد مواد لحفظها.");
  if ($("#result").hidden || compute().missing.length)
    return notify("أكمل إدخال الدرجات أولاً.");
  buildTable();
  var area = $("#tablePrintArea");
  area.classList.add("cap");
  document.body.classList.add("exporting-image");
  shot(area, { backgroundColor: "#ffffff" })
    .then(toBlob)
    .then(function (blob) {
      downloadBlob(blob, "grades-table.png");
    })
    .catch(function () {
      notify("حدث خطأ أثناء حفظ الجدول.");
    })
    .then(function () {
      area.classList.remove("cap");
      document.body.classList.remove("exporting-image");
    });
}

function fitScale(area) {
  area.classList.add("pm");
  var h = area.scrollHeight;
  area.classList.remove("pm");
  return h > CONFIG.print.heightPx
    ? Math.max(CONFIG.print.minScale, CONFIG.print.heightPx / h)
    : 1;
}
function applyPrintScale(area, s) {
  if (s >= 1) return;
  area.style.width = 100 / s + "%";
  area.style.transformOrigin = "top right";
  area.style.webkitTransform = area.style.transform = "scale(" + s + ")";
  area.style.height = CONFIG.print.heightPx + "px";
  area.style.overflow = "hidden";
}
function resetPrintScale(area) {
  [
    "width",
    "height",
    "overflow",
    "transform",
    "webkitTransform",
    "transformOrigin",
  ].forEach(function (p) {
    area.style[p] = "";
  });
}
function printTable() {
  if (!curList().length) return notify("لا توجد مواد للطباعة.");
  if ($("#result").hidden || compute().missing.length)
    return notify("أكمل إدخال الدرجات أولاً.");
  buildTable();
  var area = $("#tablePrintArea"),
    style = document.createElement("style");
  style.id = "printPageStyle";
  style.textContent = "@page{size:A4 landscape;margin:8mm}";
  document.head.appendChild(style);
  area.classList.add("compact");
  applyPrintScale(area, fitScale(area));
  document.body.classList.add("printing-table-only");
  var done = function () {
    document.body.classList.remove("printing-table-only");
    area.classList.remove("compact");
    resetPrintScale(area);
    if (style.parentNode) style.parentNode.removeChild(style);
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
}

/* ---------- Theme ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  $("#themeIc").setAttribute(
    "src",
    "./images/" + (t === "dark" ? "sun" : "moon") + ".svg",
  );
  $("#themeBtn .tooltip-text").textContent =
    t === "dark" ? "الوضع النهاري" : "الوضع الليلي";
  $('meta[name="theme-color"]').setAttribute(
    "content",
    t === "dark" ? "#0f172a" : "#2563eb",
  );
  try {
    localStorage.setItem(K.theme, t);
  } catch (e) {
    console.error("ignore");
  }
}

/* ---------- Linking ---------- */
function renderAll() {
  renderTabs();
  renderContext();
  renderSubjects();
  updateResult(false);
}
/* ---------- Modals Closing ---------- */
function topLayer() {
  return layerOpen("dialog")
    ? "dialog"
    : layerOpen("pick")
      ? "pick"
      : layerOpen("modal")
        ? "modal"
        : null;
}
function dismissTop(fromBackdrop) {
  var t = topLayer();
  if (!t) return;
  if (t === "dialog") {
    if (fromBackdrop && !dialogBackdropCloses) return;
    closeLayer("dialog");
    return;
  }
  if (t === "modal" && settingsOpen()) {
    if (!fromBackdrop) closeSettings();
    return;
  }
  closeLayer(t);
}
function bindLayer(name) {
  $(LAYERS[name][0]).addEventListener("click", function (e) {
    if (e.target.id === LAYERS[name][0].slice(1)) dismissTop(true);
    else if (e.target.closest("[data-close]")) {
      if (name === "modal" && settingsOpen()) closeSettings();
      else closeLayer(name);
    }
  });
}
function applySocialLinks() {
  var a = document.querySelectorAll("[data-social]"),
    i;
  for (i = 0; i < a.length; i++)
    a[i].setAttribute(
      "href",
      CONFIG.social[a[i].getAttribute("data-social")] || "#",
    );
}
function clearGrades() {
  grades[gKey()] = [];
  save(K.gr, grades);
  renderSubjects();
  updateResult(false);
}

document.addEventListener("DOMContentLoaded", function () {
  $("#currentYear").textContent = new Date().getFullYear();
  applySocialLinks();
  applyTheme(
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light",
  );
  applyTableColors();
  renderAll();
  $("#themeBtn").addEventListener("click", function () {
    applyTheme(
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark",
    );
  });
  $("#settingsBtn").addEventListener("click", function () {
    backup = snapshot();
    settingsModal();
  });
  $("#helpBtn").addEventListener("click", helpModal);
  $("#changeYearBtn").addEventListener("click", function () {
    yearModal(activeTab);
  });
  $("#mainTabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-sec]");
    if (b) selectSection(b.getAttribute("data-sec"));
  });
  $("#subjectsBox").addEventListener("input", onInput);
  $("#subjectsBox").addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var a = b.getAttribute("data-act"),
      i = Number(b.getAttribute("data-i"));
    if (a === "edit") subjectModal(i);
    else if (a === "del") deleteSubject(i);
    else if (a === "add") subjectModal(null);
    else if (a === "calc") updateResult(true);
    else if (a === "clear")
      confirmBox(
        "هل تريد مسح جميع الدرجات في هذه القائمة؟",
        clearGrades,
        "مسح",
      );
  });
  bindLayer("modal");
  bindLayer("pick");
  bindLayer("dialog");
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") dismissTop(false);
  });
  $("#shareBtn").addEventListener("click", shareImage);
  $("#printTableBtn").addEventListener("click", printTable);
  $("#saveTableBtn").addEventListener("click", saveTable);
});
