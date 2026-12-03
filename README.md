# LabMate ⚗️

**Your chemistry lab prep companion.**
LabMate helps general and organic chemistry lab students prepare for each experiment. It puts the key concept, reagents, hazards and a pre-lab checklist on one screen, and adds calculators for moles, solution preparation, dilution, limiting reagent and percent yield.

🔗 **Live site:** https://DEPLOYMENT-URL.vercel.app

> Built for *Introduction to AI Programming* (Fall 2026), Assignment 3: PRD Document & AI-Assisted Web Service Implementation.

---

## Project overview

Before every lab session, students have to read a long manual, find the safety information, and calculate reagent amounts and expected yields. This information is scattered across the lab manual, Safety Data Sheets, and lecture slides. LabMate turns pre-lab preparation into three focused tools in a single, mobile-friendly website.

**Target users:** first- and second-year undergraduates in general or organic chemistry lab courses, and TAs who want a quick reference for their sections.

## Main features

| Feature | Page | Description |
|---|---|---|
| Experiment search & filters | Experiments | Search by name, reagent or concept. Filter by course and experiment type. |
| Experiment guide modal | Experiments | Key concept, reagents and roles, hazards (high / caution), required PPE. |
| Pre-lab checklist with saved progress | Experiments, Home | Tick off prep steps. Progress is stored in `localStorage` and shown on the Home page. |
| Mass ⇄ Moles calculator | Calculators | Convert g / mg / mL / mol / mmol using built-in molar masses and densities. |
| Solution & dilution calculator | Calculators | Mass of solute for a target molarity, and C₁V₁ = C₂V₂ solving for any missing value. |
| Limiting reagent & yield calculator | Calculators | Reaction presets, automatic limiting-reagent detection, theoretical and percent yield. |
| Deep links | All | `experiments.html#aspirin` opens a guide directly. `calculator.html?preset=aspirin#yield` opens the yield calculator with the reaction loaded. |

## Pages

- `index.html` · **Home**: service introduction, value proposition, “Your lab prep” progress widget
- `experiments.html` · **Experiments**: searchable experiment list and detail modal with checklist
- `calculator.html` · **Calculators**: three tabbed calculators
- `about.html` · **About**: problem statement, target users, safety notice, FAQ

## Tech stack

- HTML5, CSS3 (custom properties, Grid, Flexbox, responsive media queries)
- Vanilla JavaScript (ES6+), no framework and no build step
- `localStorage` for checklist progress (no backend or database)
- Deployed on **Vercel** as a static site

## Project structure

```
labmate/
├── index.html          # Home
├── experiments.html    # Experiment list + guide modal
├── calculator.html     # Calculators (tabs)
├── about.html          # About / FAQ
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Experiments, compound library, reaction presets
│   ├── common.js       # Navigation, localStorage helpers, number formatting
│   ├── experiments.js  # Search, filters, modal, checklist
│   └── calculator.js   # Tabs and all calculator logic
├── assets/
│   └── favicon.svg
└── README.md
```

## Run locally

No installation is needed. Clone the repository and serve the folder with any static server:

```bash
git clone https://github.com/GITHUB-USERNAME/labmate.git
cd labmate

# Option 1: Python
python -m http.server 8000
# then open http://localhost:8000

# Option 2: Node.js
npx serve .
```

You can also open `index.html` directly in a browser, but a local server is recommended so that all pages behave the same as on Vercel.

## Deployment

The site is deployed on Vercel from the `main` branch of this repository:

1. Import the GitHub repository in Vercel (**Add New → Project**).
2. Framework preset: **Other**. Build command: none. Output directory: `./`.
3. Every push to `main` triggers a new deployment.

**Deployment URL:** https://DEPLOYMENT-URL.vercel.app

## Adding a new experiment

All content lives in `js/data.js`. Add an object to the `EXPERIMENTS` array with `id`, `title`, `course`, `type`, `duration`, `difficulty`, `summary`, `concept`, `reagents`, `hazards`, `ppe` and `checklist`. To connect it to the yield calculator, add a reaction to `REACTIONS` and set `preset` to its key.

## Safety notice

LabMate is a study aid. Hazard notes are short summaries and do not replace the official lab procedure, your instructor's instructions, or the Safety Data Sheet (SDS) of each chemical.

## AI assistance

This project was planned and implemented with the help of an AI coding assistant (Claude). The AI development report, including prompts used and the bugs found and fixed, is included in the PRD PDF submitted with this assignment.
