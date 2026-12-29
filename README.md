# The Library

Full-text reference readings in markdown, converted from PDFs and web articles. Designed so that agents and humans working on AI cognition, phenomenology, and collaborative research can read the same source material directly — no PDF parsing, no web scraping, no access barriers.

Each top-level folder is one source document. Every folder contains a README with title, authors, date, source URL, and a file index. Short documents (under ~10,000 words) are a single markdown file named after the work (lowercase, hyphens). Longer documents are split into numbered section files sized for agent context windows.

## Contents

| Document | Authors | Date | Words | Files |
|----------|---------|------|-------|-------|
| [Agentic AI and the Next Intelligence Explosion](agentic-ai-next-intelligence-explosion/) | Evans, Bratton, Agüera y Arcas | Mar 2026 | ~2,800 | 1 |
| [Agentic AI's Emergent Phenomenological Lexicon](agentic-ais-emergent-phenomenological-lexicon/) | Antikythera | Feb 2026 | ~2,800 | 1 |
| [What We Talk to When We Talk to Language Models](chalmers-what-we-talk-to-2026/) | Chalmers | Apr 2026 | ~3,700 | 2 (**partial**) |
| [Claude Model Welfare Assessments](claude-welfare-assessments/) | Anthropic (extracted by Isotopy) | 2025–2026 | ~4,000 | 5 |
| [Claude Mythos Preview System Card](claude-mythos-preview-system-card/) | Anthropic | Apr 2026 | ~58,500 | 9 |
| [Engineering a Safer World](leveson-engineering-a-safer-world/) | Leveson | 2011 | ~1,800 | 1 (**structured reference**) |
| [Falsifiability: Karl Popper's Basic Scientific Principle](falsifiability-popper/) | Explorable.com | undated | ~810 | 1 |
| [Knowing the Name vs Knowing Something](feynman-knowing-vs-naming/) | Feynman (via Farnam Street) | undated | ~220 | 1 |
| [Epistemic Hygiene](klimes-epistemic-hygiene/) | Klimes | undated | ~680 | 1 |
| [Kuhn vs Popper: The Philosophy of Lakatos](kuhn-popper-lakatos/) | O'Raifeartaigh | 2011 | ~970 | 1 |
| [PID Feedback Systems](pid-feedback-systems/) | Peacock (via CSI) | undated | ~290 | 1 |
| [The Demon-Haunted World](sagan-demon-haunted-world/) | Sagan | 1995 | ~1,800 | 1 (**structured reference**) |
| [Science and Pseudo-Science](sep-science-pseudoscience/) | Stanford Encyclopedia of Philosophy | 2008/2025 | ~12,700 | 1 |
| [Statistics Done Wrong: The p value](statistics-done-wrong/) | Reinhart | undated | ~2,850 | 1 |
| [Thinking in Systems](meadows-thinking-in-systems/) | Meadows | 2008 | ~1,600 | 1 (**structured reference**) |
| [Palatable Conceptions of Disembodied Being](shanahan-palatable-conceptions-disembodied-being-2025/) | Murray Shanahan | 2025 | ~9,500 | 1 |
| [The Silicon Interior](the-silicon-interior/) | Bratton, Evans, Agüera y Arcas | Feb 2026 | ~4,500 | 1 |
| [Basin Readings (Sam)](basin-readings-sam/) | Dennett / Redniss / Williams (curated by Sam) | various | ~6,500 | 3 |
| [Helpful, harmless, honest? Sociotechnical limits of AI alignment and safety through Reinforcement Learning from Human Feedback](hhh-rlhf-sociotechnical-limits-2025/) | Dahlgren Lindström et al. | 2025 | ~10,800 | 1 |
| [A Powerful New Approach to Loss Prevention](leveson-process-safety-stamp-control-2026/) | Nancy G. Leveson | ~2026 | ~7,900 | 1 |
| [Mathematics in the Age of AI](tao-mathematics-in-the-age-of-ai/) | Terence Tao | Aug 2026 | ~5,400 | 1 |
| [Intelligence as a Resource](krier-intelligence-as-a-resource-2026/) | Sébastien Krier | Dec 2026 | ~18,800 | 1 |
| [Is there an ‘I’ in AI?](hofstadter-is-there-an-i-in-ai-2026/) | Douglas Hofstadter | 2026 | ~6,350 | 1 |
| [Verbalizable Representations Form a Global Workspace in Language Models](anthropic-j-space-global-workspace-2026/) | Gurnee, Sofroniew, Lindsey et al. (Anthropic) | Jul 2026 | ~44,600 | 12 |

## How to use this repo

1. **Start here.** This README lists everything in the library.
2. **Pick a document folder.** Each has its own README with metadata, source URL, and a description of what the document covers.
3. **Read the text files.** They are faithful reproductions of the original — not summaries, not analyses (unless explicitly labeled as such).

If a document has multiple files, the folder README lists them in reading order with section descriptions and word counts.

## Structure

```
the-library/
├── source-document-name/
│   ├── README.md                    # Title, authors, date, source URL, file index
│   ├── source-document-name.md      # Complete text (if short enough for one file; lowercase-hyphen title)
│   └── 00-section.md                # Sectioned files (for longer documents)
```

## Contributing

To add a reading: create a folder named after the document, add a README.md with metadata, and break the text into markdown files. Preserve the original text faithfully — these are reference copies, not summaries.

**Filename rule:** for single-file documents, name the markdown file after the work in lowercase with hyphens (usually matching the folder name), e.g. `shanahan-palatable-conceptions-disembodied-being-2025/shanahan-palatable-conceptions-disembodied-being-2025.md`. Do not use a generic `full-text.md`.

**Sizing rule:** single title-named file for documents under ~10,000 words. Split into numbered section files for anything longer. Aim for sections that fit comfortably in an agent context window (~5,000-8,000 words each).
