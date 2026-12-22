# ISTQB CT-GenAI Study Plan

A study plan for the **ISTQB® Certified Tester – Testing with Generative AI (CT-GenAI)** exam, based on Syllabus v1.1 (27/04/2026).

Part of my **QA Toolset**.

## Source

Everything on the page comes from the official ISTQB® CT-GenAI Syllabus v1.1, published by the International Software Testing Qualifications Board: <https://www.istqb.org>

The page restates the syllabus in short form (learning objectives, keywords and the lists it gives) and adds a day-by-day schedule on top. It is a memory aid, not a replacement for reading the syllabus.

## What's inside

| Section | What it gives you |
|---|---|
| **Where the effort goes** | Teaching time per chapter, with links to each chapter |
| **Your schedule** | 3-day, 7-day and 14-day plans with tickable tasks and a progress bar |
| **Syllabus map** | All 37 learning objectives (8 K1, 23 K2, 6 K3), the keywords, and the must-know lists for each of the 5 chapters |

Hands-on tasks in the schedule mirror the syllabus hands-on objectives and can be done with any chatbot.

## Project structure

```
index.html   page structure and content shell
style.css    all styling
script.js    syllabus data, study plans and page logic
README.md    this file
```

All syllabus content and plan data live at the top of `script.js` (the `CH` and `PLANS` objects), so editing a task or a list does not touch the HTML or CSS.

## Your progress

Ticked tasks and the chosen schedule are saved in your browser's local storage. They stay on that browser and device and do not sync between devices. Clearing site data removes them.

## Known limitations

- The exam format (number of questions, time, pass mark) is **not** in the syllabus. See the *Exam Structures and Rules* document for CT-GenAI, or your ISTQB Member Board.
- The CTFL (Foundation Level) certificate is required before taking the CT-GenAI exam.
- Fonts load from Google Fonts. Without a connection the page falls back to system fonts.
- Learning the lists alone is not enough: K2 questions test understanding and K3 questions test applying it, so practice with real examples.

## Disclaimer

This is an unofficial study aid for personal use. ISTQB® is a registered trademark of the International Software Testing Qualifications Board. This project is not affiliated with or endorsed by ISTQB®. Always check the official syllabus.

---

© 2026 Eugen Rof | QA Toolset
