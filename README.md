# TETE Learning – IGNOU Study App

A simple, phone-friendly study app for these IGNOU courses (BAG / BAM):

| Code | Course | Stage |
|---|---|---|
| BPCC131 | Foundations of Psychology | 1 ✅ |
| BEGC131 | Individual and Society | 2 ✅ |
| BEGC132 | Selections from Indian Writing: Cultural Diversity | 2 ✅ |
| BPYC131 | Indian Philosophy | 3 ✅ |
| BEDSV101 | Value Education | 3 ✅ |
| BEVAE181 | Environmental Studies | 4 |
| BPAG171 | Disaster Management | 4 |

## Features
- **Duolingo-style path** – short lessons, one simple idea per screen, quick questions after
- Wrong answers come back at the end of the lesson
- XP and daily streak (saved on the phone)
- **⭐ Most asked** report per subject: topics ranked by how often they came in past papers, with what to write
- All lessons open – start anywhere
- **Student Guide** – marks, assignments, exams, answer writing, study plan, links, checklist
- Light / dark theme

## Run it
Open `index.html` in a browser, or turn on GitHub Pages:
Settings → Pages → Source: `main` branch, `/ (root)`.

## Adding a subject (next stages)
1. Create `js/data/<code>.js` filling `window.CONTENT["<CODE>"]` with `emoji`, `exam`, `lessons` (steps) and `examQs` – copy the shape of `bpcc131.js`.
2. Add a `<script>` line for it in `index.html`.

Notes are revision aids. Always study from the official IGNOU blocks on eGyanKosh and confirm rules and dates on ignou.ac.in.
