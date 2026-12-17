# Grade Calculator

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![Version](https://img.shields.io/badge/version-3.2.0-blue.svg)](https://github.com/sohaib-frontend1/grade-calculator/releases)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-success.svg)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2015-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![RTL](https://img.shields.io/badge/UI-Arabic%20RTL-informational)](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir)

A responsive, fully client-side, offline-first grade calculator for Egyptian students
across the Al-Azhar, General Education, and Baccalaureate systems.
The interface is Arabic (RTL) and makes no external network requests.

**Live Demo:** [https://sohaib-frontend1.github.io/grade-calculator/](https://sohaib-frontend1.github.io/grade-calculator/)

---

## Overview

Grade Calculator is a lightweight, client-side web application designed to help
students calculate their total score, percentage, and grade estimation quickly.
It supports the General, Al-Azhar, and Baccalaureate educational systems with
full subject management, year/stage selection, and customizable table styling.

The application provides a streamlined interface for managing subjects, validating
input data, and generating visual reports without the need for a backend server.

**Privacy:** No server, no database, no tracking. All user data remains in the browser.

**Offline:** Installable as a PWA. After the first visit, the application runs
without an internet connection.

---

## Screenshots

### Light Mode
![Grade Calculator - Light Mode](images/screenshot-light-mode.png)

### Dark Mode
![Grade Calculator - Dark Mode](images/screenshot-dark-mode.png)

### Grades Table
![Grade Calculator - Grades Table](images/grades-table.png)

---

## Key Features

### Educational Systems Support

- **General Education:** Primary (1–6), Preparatory (1–3), and Secondary (1–3).
- **Al-Azhar:** Primary (1–6), Preparatory (1–3), and Secondary (1–3), with
  the full Azhar subject list per stage.
- **Baccalaureate:** First Secondary year only, with the official Baccalaureate
  subject list.
- **Custom Sections:** User-defined sections are flat subject lists with no
  stages or years.
- **Section Management:** Add or delete custom sections, and switch between
  them from the settings dialog.

### Subject Types

- **Normal Subject:** Counts toward the total score.
- **Basic Subject:** Name is locked and the subject cannot be deleted, but its
  maximum score, pass percentage, and coursework split remain editable.
- **Pass/Fail Only Subject:** Does not count toward the total score and has its
  own pass percentage (default 50%). A row is marked as failed if the obtained
  score is below the pass percentage of its maximum.
- **Coursework Split:** A subject can be split into coursework and exam marks.
  The sum of both must equal the maximum score, and both values are required
  before the subject is considered complete.

### Core Functionality

- **Dynamic Subject Management:** Add, edit, or remove subjects and define the
  maximum score for each, accommodating different grading scales.
- **Per-Subject Pass Percentage:** Overrides the global pass percentage when set.
- **Instant Calculation:** The result card updates in real time as grades are
  entered. A manual "احسب النسبة" button is also provided to force a calculation
  even when some fields are still empty.
- **Data Validation:** Strictly enforces data integrity by preventing negative
  values and restricting input to the maximum allowable grade per subject.
  Calculations only execute when all required fields are correctly populated.
- **Missing/Failed Lists:** The result card lists missing subjects and subjects
  below their pass threshold.
- **Local Data Persistence:** All user data (grades, subject lists, sections,
  pass percentage, table colors, and the auto-save preference) is stored in the
  browser's LocalStorage. No external database is required, ensuring privacy and
  offline accessibility.

### User Interface

- **Responsive Design:** Optimized for mobile, tablet, and desktop using
  modern CSS techniques (custom properties and flexbox, with vendor prefixes
  for older WebKit).
- **Theme Toggle:** Dynamic Dark/Light mode, persisted in `localStorage` under
  the `theme` key. The active theme is applied before first paint to avoid a
  flash of the wrong theme.
- **Interactive Progress Bar:** Gradient fill visually represents the score.
- **Layered Dialogs:** Modal, picker, and confirmation dialogs are stacked in
  separate layers so a confirmation can appear above a form, and the `Escape`
  key closes the topmost layer only.
- **Toast Notifications:** Lightweight, non-blocking notifications for
  instantaneous input warnings.
- **Built-in User Guide:** A dedicated help dialog in Arabic explaining how to
  navigate the app, customize subjects, and use each export option.

### Export and Sharing

- **Share Result as Image:** Export the full result card as a high-quality PNG.
- **Save Table as Image:** Export only the grades table as a clean image, ready
  to share.
- **Share as Image:** Share results directly via WhatsApp, Facebook, or any app.
  Uses the Web Share API on supported mobile devices and automatically downloads
  the image on desktop platforms.
- **Print Full Result:** Print the result card with print-specific CSS.
- **Print as Table:** Print a clean, organized table of grades. Dedicated CSS
  media queries format the table for A4 landscape printing, with color accuracy
  and structural integrity preserved.

### Table Customization

- **Six Color Presets:** Default, Blue, Green, Purple, Dark, and Pink.
- **Five Color Pickers:** Header background, header text, cell background, cell
  text, and border color.
- **Reset to Default:** One-click reset to the default palette.
- **Live Preview:** A small preview table inside the settings dialog updates
  immediately as colors are changed.
- **Persistence:** Colors are stored in `gradecalc_table_colors_v3` and applied
  to both the printed table and the exported image.

### Progressive Web App

- **Installable:** Includes a Web App Manifest with `display: standalone`,
  `dir: rtl`, and `lang: ar`.
- **Offline-Ready:** Cache-first service worker (`scripts/sw.js`) serves the
  application shell from the cache after the first visit.
- **All Assets Bundled Locally:** Fonts and `html2canvas` are served from the
  repository, so the application makes no external network requests at runtime.

### Auto-Save Toggle

- **Enabled (default):** Section additions, deletions, subject edits, color
  changes, and pass percentage changes are persisted immediately.
- **Disabled:** Changes are held in memory and only persisted when the user
  clicks "حفظ الإعدادات". A snapshot is taken when the settings dialog opens,
  so "إلغاء" restores the previous state.

---

## Color Palette

| Element | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| Primary Blue | `#2563EB` | `#60A5FA` |
| Primary Blue (dark) | `#1D4ED8` | `#2563EB` |
| Success | `#1ED19E` | `#21CB9B` |
| Danger | `#F52200` | `#FF0000` |
| Sun Icon (Dark Mode) | — | `#FBBF24` |
| Moon Icon (Light Mode) | `#334155` | — |
| Hover Background | `#F1F5F9` | `#334155` |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Structure | HTML5 (single `index.html`) |
| Styling | CSS3 — custom properties, flexbox, vendor-prefixed for older WebKit |
| Logic | Vanilla JavaScript (ES2015) — no framework, no build step |
| Storage | `localStorage` |
| Export | html2canvas (bundled locally — `scripts/html2canvas.min.js`) |
| PWA | Web App Manifest + Service Worker (`scripts/sw.js`) |
| Fonts | Tajawal, Marhey, ReemKufi, GIGI (local, `fonts/`) |
| Printing | `window.print` + dedicated `@media print` rules |

---

## Folder Structure

```text
grade-calculator/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── LICENSE
├── styles/
│   └── style.css
├── scripts/
│   ├── script.js
│   └── html2canvas.min.js
├── images/
│   ├── icon.png              (PWA icon + favicon)
│   ├── logo.png              (header logo)
│   ├── share.jpg             (Open Graph preview)
│   ├── moon.svg / sun.svg    (theme toggle)
│   ├── cog.svg / help.svg    (header buttons)
│   ├── add.svg / trash-can.svg / marker.svg / lock.svg
│   ├── share-from-square.svg / table-cells.svg / image.svg
│   └── linkedin.svg / facebook.svg / x-twitter.svg / telegram.svg
└── fonts/
    ├── Tajawal-Regular.ttf
    ├── Tajawal-Bold.ttf
    ├── Marhey-VariableFont_wght.ttf
    ├── ReemKufi-VariableFont_wght.ttf
    └── GIGI.TTF
```

---

## Installation and Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/sohaib-frontend1/grade-calculator.git
   ```

2. Navigate to the project folder:

   ```bash
   cd grade-calculator
   ```

3. Serve the folder over HTTP (service workers do not run from `file://`):

   ```bash
   python3 -m http.server 8080
   ```

4. Open `http://localhost:8080`.

All paths are relative, so the project deploys unchanged to a GitHub Pages
subfolder such as `/grade-calculator/`.

## Storage Keys

| Key | Purpose |
| :--- | :--- |
| `gradecalc_subjects_v3` | Subjects per section (or per year for built-in sections) |
| `gradecalc_sections_v3` | List of section IDs (built-in + custom) |
| `gradecalc_grades_v3` | Entered grades, keyed by `<section>-<year>` or `<custom>-flat` |
| `gradecalc_passPercent_v3` | Global pass percentage (default `50`) |
| `gradecalc_activeMainTab_v3` | Currently selected section |
| `gradecalc_activeYear_v3` | Currently selected year |
| `gradecalc_autosave_sections_v3` | Auto-save toggle (default `true`) |
| `gradecalc_table_colors_v3` | Table color overrides `{head, headx, cell, cellx, bd}` |
| `gradecalc_schema_v3` | Schema version (currently `5`) — used to reset stored data when the shape changes |
| `theme` | `"light"` / `"dark"` (raw string, not JSON) |

> **Note:** changing `CONFIG.schema` drops both `gradecalc_subjects_v3` and
> `gradecalc_grades_v3`, which resets all subject lists to the built-in defaults
> and wipes entered grades. It is intended for schema-breaking changes only.

---

## Browser Support

| Browser | Minimum |
| :--- | :--- |
| Chrome / Edge | 80+ |
| Firefox | 75+ |
| Safari / iOS | 13+ |
| Samsung Internet | 12+ |

Image export and PWA installation require a modern browser. The calculator
itself degrades gracefully without `navigator.share` (falls back to download).

---

## Migration Notes

The previous version (the one currently on the default branch) used
`calculator_*` storage keys and had no PWA, no year/stage support, and no
per-subject pass percentage. Version 3.2.0 uses the `gradecalc_*_v3` keys, so:

- Old `calculator_*` data is not migrated automatically. The first load after
  updating starts from the built-in defaults.
- Users who want to keep their previous grades should copy them manually
  before the update, or use the old version to read them.

---

## Release History

### v3.2.0
- Full rebuild on the v3.x architecture.
- PWA: Web App Manifest + Service Worker (offline-ready, installable).
- Years and stages: Primary (1–6), Preparatory (1–3), Secondary (1–3).
- Baccalaureate section (First Secondary year only).
- Subject types: Normal, Basic (locked name), Pass/Fail Only.
- Per-subject pass percentage and coursework split.
- Real-time result card, layered dialogs, toast notifications.
- Chunked grades table (6 subjects per row) + total table.
- Table color presets, color pickers, reset, live preview.
- Local fonts and local html2canvas (no CDN dependencies).
- Social links (LinkedIn, Facebook, X, Telegram).
- Auto-save toggle and year change from the settings dialog.
- Storage keys renamed from `calculator_*` to `gradecalc_*_v3`.

### Initial version (previous release)
- Two sections: Al-Azhar and General.
- Manual "احسب النسبة" button.
- Single fixed grades table.
- `calculator_*` storage keys.
- No PWA, no years/stages, no per-subject pass percentage.

---

## License

This project is licensed under **CC BY-NC 4.0**.

- Free for personal and educational use.
- Commercial use is not allowed.

Copyright © Sohaib Sabry Al-Shazly.
