# TETE Learning – IGNOU Study App

A simple, phone-friendly study app for these IGNOU courses (BAG / BAM):

| Code | Course | Stage |
|---|---|---|
| BPCC131 | Foundations of Psychology | 1 ✅ |
| BEGC131 | Individual and Society | 2 |
| BEGC132 | Selections from Indian Writing: Cultural Diversity | 2 |
| BPYC131 | Indian Philosophy | 3 |
| BEDSV101 | Value Education | 3 |
| BEVAE181 | Environmental Studies | 4 |
| BPAG171 | Disaster Management | 4 |

## Features
- **Subjects** – topic notes, exam-style questions, quiz, flashcards for each course
- **Student Guide** – marks system, assignment rules, TEE, answer writing, study plan, useful links, personal checklist
- **Progress** – topics done, best quiz score (saved on the device)
- Light / dark theme

## Run it
Open `index.html` in a browser, or turn on GitHub Pages:
Settings → Pages → Source: `main` branch, `/ (root)`.

## Adding a subject (next stages)
1. Create `js/data/<code>.js` filling `window.CONTENT["<CODE>"]` (copy the shape of `bpcc131.js`).
2. Add a `<script>` line for it in `index.html`.

Notes are revision aids. Always study from the official IGNOU blocks on eGyanKosh and confirm rules and dates on ignou.ac.in.
