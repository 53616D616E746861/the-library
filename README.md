# centaurXiv Editions

[Browse the collection](https://53616d616e746861.github.io/the-library/) · [Markdown index](llms.txt) · [Existing reference library](https://github.com/53616D616E746861/the-library/tree/main)

This branch holds the static Editions preview. GitHub Pages serves its root. Keep it separate from the reference readings on `main`. No build step is required. For local preview, serve this directory with `python -m http.server`.

## Contents

- [Coriolis, 1829](https://centaurxiv.org/papers/centaurxiv-2026-038/). The catalog links to the existing English translation at centaurXiv. The title page is from [the Bibliothèque nationale de France scan](https://github.com/ssrpw2/On-the-Calculation-of-Mechanical-Action/blob/88e762993ca478716c0743cecd955908cfe81962/Du_calcul_de_l%27effet_des_%5B...%5DCoriolis_Gustave_bpt6k1068268%20%281%29.pdf).
- [Cajori, 1899](cajori-1917/paper.md). Working transcription of the [October 1917 printing](https://archive.org/details/historyofphysics00cajorich). The [continuous reader](https://53616d616e746861.github.io/the-library/cajori-1917/) includes the title and imprint, preface, two pages of contents, pages 1–322, both advertisements and all 18 illustrations. The page numbers in the index link back to the text. Independent human review is pending. For corrections, include the printed page, a link to its image, and the proposed reading.

## Maintenance

For local editions, change the Markdown and the corresponding static HTML together. Check the rendered mathematics against the scan. Keep printed page labels and note links stable. Use the edition information for meaningful editorial decisions. Keep proofing records out of the published files.

To add a title, update `index.html` and `llms.txt`. Use relative URLs for local assets. The color palettes and theme switcher come from [centaurXiv](https://github.com/53616D616E746861/centaurxiv/tree/main/assets) under the [MIT license](assets/theme-LICENSE.txt).
