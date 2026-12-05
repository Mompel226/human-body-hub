<div align="center">

<h1>🫀 &nbsp;Human Body Hub</h1>

**Nine topics inside one body — Cambridge IGCSE Biology 0610.**

Point at a lab and its organs light up where they really sit. Open the lab and work through the
topic with questions that mark themselves.

[![Open the site](https://img.shields.io/badge/▶_Open_the_site-0969DA?style=for-the-badge&logoColor=white)](https://nlcsbiology.com/human-body-hub/)
[![Light version](https://img.shields.io/badge/Light_version-218BFF?style=for-the-badge&logoColor=white)](https://nlcsbiology.com/human-body-hub/plate.html)

![IGCSE Biology 0610](https://img.shields.io/badge/IGCSE_Biology-0610-3D7A54)
![No sign-up](https://img.shields.io/badge/students-no_sign--up_needed-6FA287)

by **Dr Daniel Mompel Riera**

</div>

![The hub: a body reconstructed from MRI, its muscles over the skeleton, beside the labs that are open](docs/img/hub-3d.png)

---

## Where this sits

One **shelf** of the [Biology Hub](https://nlcsbiology.com/biology-hub/), the front door to
every Biology app here. A student goes front door → this shelf → a lab. The link at the top of
the page goes back up.

| # | Topic | Lab | |
|:--:|-------|-----|:--:|
| 7 | Human nutrition | [**Digestion Lab**](https://nlcsbiology.com/digestion-lab/) | 🟢 live |
| 9 | Transport in animals | [**Circulation Lab**](https://nlcsbiology.com/circulation-lab/) | 🟢 live |
| 10 | Diseases and immunity | [**Immunity Lab**](https://nlcsbiology.com/immunity-lab/) | 🟢 live |
| 11 | Gas exchange in humans | [**Gas Exchange Lab**](https://nlcsbiology.com/gas-exchange-lab/) | 🟢 live |
| 12 | Respiration | [**Respiration Lab**](https://nlcsbiology.com/respiration-lab/) | 🟢 live |
| 13 | Excretion in humans | [**Excretion Lab**](https://nlcsbiology.com/excretion-lab/) | 🟢 live |
| 14 | Coordination and response | Coordination Lab | ⚪ soon |
| 15 | Drugs | Drugs & AMR Lab | ⚪ soon |
| 16 | Reproduction | Reproduction Lab | ⚪ soon |

## For your students

Send them the link. No account, no sign-up, no install, nothing to pay — on a phone, a
Chromebook or a school PC.

> [!TIP]
> **Want their scores in a spreadsheet of your own?**
> That is set up once, for every lab at the same time, and it is explained in the main hub:
> **[Would you like to see how your students are doing?](https://github.com/Mompel226/biology-hub#-would-you-like-to-see-how-your-students-are-doing)**
> The script and the class-import window live there too.

## What is on the page

**The 3D body** — `index.html` — reconstructed from a real MRI scan. Turn it, zoom, and peel
back skin, skeleton and muscle to reach what lies underneath. 9 MB.

**The flat plate** — `plate.html` — the same nine topics on an anatomical drawing, a few hundred
kilobytes, for a slow connection or an old device.

![The light version: a flat anatomical plate of the body beside the same labs](docs/img/hub-plate.png)

Left alone, the plate tours the systems by itself, so anyone glancing at the screen sees what
the body does.

## For developers

The `tools/` named here stay on Daniel's computer: they are not in this repository (since 18 Oct 2026).

Static files, no framework. The one build step is `node tools/stamp.mjs`, before every push.

- **`js/topics.js` is the topic register.** When a lab is finished, give its topic a `url` and
  change `status` to `live`. Each entry carries the organ system to light (`sys`) and the organ a
  label points at (`anchor`). A new lab also needs its row in `labs-shared/labs.json` (its size
  comes from there), its door on the front door (biology-hub `js/shelves.js`) and a sitemap entry;
  `docs/BUILD-NOTES.md` has the list.
- `js/hub.js` reads it and wires the paper side to the specimen. `js/body3d.js` renders the
  3D body; `plate.html` holds the plate (`assets/anatomy/body.svg`) inlined.
- `css/hub.css` is the whole style. `docs/BUILD-NOTES.md` has the detail, and
  `docs/link-back.md` is the recipe for a lab's link back up here.

Before every push, run `node tools/stamp.mjs`. It writes every `?v=` in `index.html` and
`plate.html`, and `version.txt`, from one value (the stamps are the real cache key), leaving
`body.glb?v=` alone on purpose; and it copies in `labs-shared/labs.json` and `progress.js`.
Never bump the stamps by hand.

## Sources and licences

The body is reconstructed from **[BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html)**,
© The Database Center for Life Science, licensed under
[CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en).
Anatomical art from [Servier Medical Art](https://smart.servier.com/), CC BY 4.0. Type: Fraunces,
IBM Plex Mono and Inter, all open licences.

Made by **Dr Daniel Mompel Riera** ·
[dmompelriera@nlcsjeju.kr](mailto:dmompelriera@nlcsjeju.kr)

## Licence

| What | Licence |
|---|---|
| **The software** — everything that runs: JavaScript, Apps Script, Python, Swift, HTML structure, CSS, build tools | [AGPL-3.0](LICENSE) |
| **The teaching material** — question text, explanations, diagrams and images I made, wherever they are stored | [CC BY-NC-SA 4.0](LICENSE-CONTENT) |

**In plain English.** Use it, change it, run it for your students — free, and you never need to ask.
If you change the software and let anyone else use it, *including over a network*, you have to publish
your source under the same licence. You may not sell the teaching material or use it commercially, and
the credit has to stay.

**Not covered:** third-party images and media keep their own licences — see the picture credits.

© 2026 Dr Daniel Mompel Riera. I hold the copyright, so I can grant other terms: if you want to use any of
this commercially, ask me at <dmompelriera@nlcsjeju.kr>.
