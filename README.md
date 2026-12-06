# ARINC Bus Study

A static study site on avionics data buses: ARINC 429, ARINC 629, ARINC 664 Part 7 (AFDX), ARINC 825, ARINC 818, ARINC 653 (APEX), ARINC 659 (SAFEbus), and MIL-STD-1553 as a reference point. It also covers data loading and maintenance, other ARINC systems (ARINC 717, 629, 661, and 825), system integration and assurance, and a capstone project.

## How to open the site

Double-click `index.html` in this folder. It opens in any modern browser. No server, npm install, or build step is needed.

The left sidebar is the same on every page. On narrow screens it becomes a menu behind the Menu button. The Dark theme button switches the colour scheme, and the choice is saved in the browser.

The home page has a search box that filters the topic cards.

## Topics

The sidebar and the home page list the same 16 entries, in this order:

1. Home (`index.html`)
2. Overview
3. ARINC 429
4. ARINC 629
5. ARINC 664 Part 7 (AFDX)
6. ARINC 825 and 818
7. ARINC 653 and 659
8. Data loading and maintenance
9. Other ARINC systems
10. System integration and assurance
11. Capstone project
12. Comparison
13. Certification and standards
14. Glossary
15. FAQ and quiz
16. References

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
    ├── data-loading.html         ARINC 615A and ARINC 665 loading, manifests, rollback, secure updates
    ├── other-arinc-systems.html  ARINC 717, 825, 629, and 661 compared
    ├── integration-assurance.html Traceability, latency, redundancy, safety assessment, DO and ARP standards
    ├── capstone-project.html     Design exercise: 429 decode, AFDX-style routing, failure tests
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
- The full list of URLs is on `pages/references.html`. Three links from the author's draft (SAE Mobilus and af.org) are in their own section there, marked not verified in facts.md. No page cites them.
- Where two sources disagree, the page says so. Examples: the ARINC 429 differential swing, the ARINC 629 terminal count, and the current ARINC 825 supplement.
- The label table, refresh rates, most document numbers, and several AFDX and ARINC 818 parameters are not confirmed by public sources. They carry the verify badge.

## Checks run on this build

Checks V1 to V9 are listed with their results in the task's evidence record. This site has no unit tests and no test framework.

## Version control

this folder is a git repository on branch main with remote origin https://github.com/SSnp75/HW-ARINC.
