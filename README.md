# ARINC Bus Study

A static study site on avionics data buses: ARINC 429, ARINC 629, ARINC 664 Part 7 (AFDX), ARINC 825, ARINC 818, ARINC 653 (APEX), ARINC 659 (SAFEbus), and MIL-STD-1553 as a reference point.

## How to open the site

Double-click `index.html` in this folder. It opens in any modern browser. No server, npm install, or build step is needed.

The left sidebar is the same on every page. On narrow screens it becomes a menu behind the Menu button. The Dark theme button switches the colour scheme, and the choice is saved in the browser.

The home page has a search box that filters the topic cards.

## Folder structure

```
ARINC/
├── index.html                    Home page, topic search, badge legend, sources
├── README.md                     This file
├── css/
│   └── style.css                 Shared styles for all pages
├── js/
│   └── main.js                   Theme toggle, menu toggle, topic filter, quiz engine
├── assets/
│   └── diagrams/
│       ├── arinc429-word.svg          32-bit ARINC 429 word layout
│       ├── arinc429-rz-waveform.svg   Bipolar return-to-zero waveform
│       ├── arinc429-topology.svg      ARINC 429 bus topology
│       ├── afdx-dual-network.svg      AFDX dual redundant networks A and B
│       └── csma-ca-concept.svg        ARINC 629 CSMA/CA concept
└── pages/
    ├── overview.html             What ARINC is and the bus families
    ├── arinc-429.html            ARINC 429 in depth, with worked words
    ├── arinc-629.html            ARINC 629 and CSMA/CA
    ├── arinc-664-afdx.html       ARINC 664 Part 7 (AFDX)
    ├── arinc-825-818.html        ARINC 825 (CAN-based) and ARINC 818 (video)
    ├── arinc-653-659.html        ARINC 659 (SAFEbus) and ARINC 653 (APEX)
    ├── comparison.html           Matrix across all buses
    ├── certification.html        DO-178C, DO-254, and where to get the standards
    ├── glossary.html             Terms, A to Z
    ├── faq-quiz.html             Questions and answers, and a scored quiz
    └── references.html           Every public source URL, grouped by bus
```

## Reading the badges

- **Verified** (green): a public source confirmed the value. The page cites the fact ID, and the source is in the page's Sources list.
- **verify against the ARINC specification** (amber): no public source confirmed the value, or the sources disagree. Check the ARINC document before you rely on it.

Each page cites fact IDs such as `F429-17` or `FSTD-13`. These IDs come from the research file used to write the site.

## Sources and limits

- ARINC specifications are paid documents. This site does not copy their text. It paraphrases public secondary sources, manufacturer datasheets and application notes, academic papers, and encyclopedia leads.
- Encyclopedia sources (Wikipedia and a German Wikiwand page) are leads only. Their values carry the verify badge unless another source confirmed them.
- The full list of URLs is on `pages/references.html`.
- Where two sources disagree, the page says so. Examples: the ARINC 429 differential swing, the ARINC 629 terminal count, and the current ARINC 825 supplement.
- The label table, refresh rates, most document numbers, and several AFDX and ARINC 818 parameters are not confirmed by public sources. They carry the verify badge.

## Checks run on this build

- Every internal link and image target in the HTML files exists.
- Every SVG diagram parses as XML.
- The quiz data parses and the quiz engine script passes a syntax check.

The full results are in the task's verification record. This site has no unit tests and no test framework.

## Version control

This folder is set up as a local git repository with one initial commit. It has no remote. Add a remote and push when a remote URL is available.
