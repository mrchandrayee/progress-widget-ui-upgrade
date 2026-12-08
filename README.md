# Progress Widget UI Upgrade

Responsive HTML/CSS/JavaScript recreation of the supplied 13.03-second vertical video.

## Screen content captured from the video

### Basic Progress Widget UI
- Heading: `Project Progress`
- Completion: `75% Complete`
- Blue horizontal progress bar at 75%.
- Supporting text: `3 of 4 tasks completed`.

### Premium Progress Widget UI
- Header: `Project Progress`
- Subtitle: `Tracking your progress`
- Circular progress ring: `75% Complete`.
- Task status: `9 / 12 Tasks Completed`.
- Growth badge: `↑ 18%`.
- Trend chart footer: `Updated today` and `+2 tasks this week`.
- Weekly Activity subtitle: `Your productivity this week`.
- Activity badge: `Active`.
- Weekly chart values: Mon 4, Tue 7, Wed 5, Thu 9, Fri 6, Sat 8, Sun 3.
- Summary metrics: Total Tasks 12, Tasks Done 9, Days Left 18.
- Purple/blue gradient accents and white rounded cards.

## Interactions added
- Both widgets display the same completion percentage.
- Basic widget options menu: complete one task or reset progress.
- Premium widget options menu: complete one task or reset progress.
- Click the premium progress card's options menu to open the project controls.
- Slider updates completed tasks from 0 to 12.
- Apply updates the circular ring, percent, task counts and basic horizontal bar.
- Reset restores the video state: 9/12 tasks (75%).
- Menus close on outside click or Escape.
- Responsive layout and reduced-motion preference support.

## Run locally
No external dependencies or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
progress-widget-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
All visible labels and numerical values listed above are taken from the video frames. The two code panels are too small to transcribe line-by-line with confidence, so the source files are a complete functional reconstruction of the visible design and behaviors, not a byte-for-byte extraction of the video's original code. The weekly activity data and 18% badge are represented as shown; the task progress slider changes the progress values locally. No backend, account system or permanent database storage is connected.
