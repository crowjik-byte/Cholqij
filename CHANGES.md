# Changes — Cholq'ij Project

*A running log of edits, kept as plain static text so it can be checked without executing any JavaScript. Add a new entry at the top (most recent first) every time you make a change on either platform — this is how the other platform knows what to check for before doing further work.*

**Format:** `## YYYY-MM-DD — [Platform] — short description`, followed by a one- or two-line note on what actually changed and which file(s) it touched.

---

## 2026-12-30 — Claude chat — All twenty glyph drawings redone in Classic forms
- New simplified drawings on the front card, `day-signs.html` and every sign page, checked against Stuart's articles, Morley (1915) and the chart in Boot (2003). Kan, Kame, Tz'i', Tz'ikin and B'atz' use short Classic forms.
- Each sign page has an "Our drawing" line with its source. `noj.html` now follows Stuart's Caban article. `sources.html` lists Morley and Boot.

---

## 2026-12-30 — Claude chat — New Toj drawing
- Replaced the invented bowl and flame with our own simplified drawing of the later Classic sign, after the examples in David Stuart's "Day Sign Notes: Muluc / Toj" (2026). Changed on the front card, `toj.html` and `day-signs.html`.
- Restored styles missing from `page.css` since 2026-12-29: the day-sign list, the previous/next links and the birth-date box.

---

## 2026-12-29 — Claude chat — Fire ceremony, Jungian writing and Sources rewritten
- The three older pages now use the same format and tone as the day pages. File names are unchanged; two have new titles.
- `fire-ritual.html`: the New Fire material now rests on Helmke, Nielsen and Rivera (2023) and the Classic material on Nájera (2019). The 1426 Great Shield Dance date is marked as unchecked.
- `jungian-analysts.html`: added Rubinstein (2000), Maud Oakes, and questions to bring to a Jungian reading.
- `sources.html`: shorter, says how each source was read, and puts Maya authors first among those still needed.

---

## 2026-12-29 — Claude chat — All twenty signs rewritten
- One page per sign, replacing `glyph-and-energy.html`, which now redirects (old `#sign` links still work). Q'anil, Tz'ikin and Ajmaq are covered for the first time.
- New `day-signs.html` (index and how to read the pages) and `cross.html` (a birth date's cross, with the counting shown).
- The same menu on every page except the front card. The front card's short meanings match the sign pages.
- Not yet revised: `fire-ritual.html`, `jungian-analysts.html`, `sources.html` keep their older text.

---

## 2026-12-29 — Claude chat — First rewritten sign pages and the solar calendar
- New `kame.html` and `toj.html`, replacing those entries in `glyph-and-energy.html`. New `solar-calendar.html`, linked from the solar date on the front page.
- `cholqij.js` now holds the calendar arithmetic for all pages; `page.css` holds the shared style.
- `index.html`: the direction is labeled as one of several schemes, explained at `solar-calendar.html#directions`.

---

## 2026-12-29 — Claude chat — Corrections to the live pages
- `index.html`: the solar date now follows the highland count (0 Nab'e Mam on the year bearer's day), 40 days ahead of the Classic count used before. Checked against MayaTecum, The Four Pillars and van den Akker (2018). `cholqij.html` now redirects to `index.html`.
- `glyph-and-energy.html`: corrected Kej (four names, deer-head origin of the glyph), Toj (water and jade), Tz'i' (shared calendar), Iq' ("hurricane"), Aj (five-sign cycle), Imox (fieldwork dates, "month Imix"), Tijax (footnotes), and the description of Barnhart's thesis. Added a corrections note.
- `sources.html`: added van den Akker; updated Kaufman, Barnhart and Huracán.

---

## 2026-12-29 — Claude chat — Personal pages moved off the public site
- Personal pages and personal references removed; the site now holds only the calendar and its research. Repository history was restarted at this point.

---

## 2026-08-14 — Claude chat — Handoff point / changelog created
- This file created as part of setting up the Boodlebox handoff. No content changes beyond this — everything in the file package shared alongside this entry (15 signs researched) is the baseline both platforms should treat as current.
- Files as of this entry: `index.html`, `cholqij.html`, `glyph-and-energy.html`, `jungian-analysts.html`, `sources.html`.

---

## 2026-08-16 — Claude chat — Kan, Kame, Kej glyphs verified against reference images
- Redrew all three glyphs on `cholqij.html` (and `index.html`) to match uploaded reference images. Kan and Kame now marked `verified:true`; Kej was already marked verified but redrawn against a new, better reference.
- `glyph-and-energy.html`: refined Kan's Academic section and Convergence note — reference images show a specific eye + scale-dot + trailing-line composition, which now directly matches MayaTecum's own "dot-eyes from which nothing escapes" quote already in the Daykeeper section (a genuine convergence, not just a redraw). Added an honesty note to Kej's Academic section flagging that its reference image was more ambiguous than most, and the redesign is a best-effort reading rather than a confirmed match.
- No changes to Kame's research text — the new reference matches the existing skull/eye-socket/teeth description already there, just a different specific visual arrangement.
- Boodlebox: no edits since last sync, confirmed directly rather than via the live-site check (fetching `CHANGES.md` itself directly isn't yet possible from this side — see note below).

---

## 2026-08-16 — Claude chat — Added a low-key link to CHANGES.md from the main page
- `cholqij.html` / `index.html`: added a small, muted "changelog" link at the bottom of the page linking to `CHANGES.md`. This means the Claude.ai chat thread can now actually fetch this file's contents directly (previously it could only be told about changes manually) — once uploaded, future sessions should be able to check this file on their own before doing further work.

---

## 2026-08-19 — Claude chat — Toj's "Other Maya traditions" expanded (Muluk comparison)
- `glyph-and-energy.html`: Toj entry gets a substantial new subsection comparing the K'iche' (MayaTecum) glyph reading against the Yucatec name for the same calendar position, Muluk — jade/water droplet, patron deity Chaak (a real thread back to Kawoq's page). Covers the meaning-convergence despite different core images, the "Ixtoj"/Xquic linguistic bridge to Ajpu's page, a third "Moon" reading from an academic archaeologist, and — the most substantive addition — real academic backing (Schele & Freidel, Schele & Miller) for reading the "precious liquid" as sacrificial blood, which turns out to complete rather than compete with Tohil's own blood-for-fire demand already on this page.
- `sources.html`: added Schele & Freidel / Schele & Miller as a new source entry.
- Two reference images this round were both confirmed to be for Toj (not new signs) — MayaTecum's own glyph (matching culturaespiritualmaya.com) and a FAMSI-hosted academic glyph labeled under the Yucatec name Muluk. No glyph redraw made; the existing MayaTecum-based glyph on the main card stays as the primary visual, per this project's K'iche'-centered approach — the Muluk comparison lives in the research page only.

---

## 2026-08-19 — Claude chat — Toj daykeeper gap filled; new Fire Ritual Across Mesoamerica page created
- `glyph-and-energy.html`: Toj's daykeeper section now has real Four Pillars and CulturaEspiritualMaya material (previously flagged as a gap). Added a genuinely significant finding to the Other Maya traditions section — the Nahuatl (Aztec) name for this day position, Atl, means "water" outright, meaning both Yucatec Muluc and Nahuatl Atl independently center on water while K'iche' Toj is the outlier with fire/payment — real evidence (not proof) that the water/jade reading may be closer to whatever's older across Mesoamerica.
- **New page: `fire-ritual.html`** ("Fire Ritual Across Mesoamerica") — a dedicated page tracing fire ceremony from Preclassic archaeology (a genuinely fresh 2026 find at Yaxché de Peón) through Classic-period textually-documented rites (David Stuart's och k'ahk'/el-naah), Postclassic codex evidence that fire and blood sacrifice operated together rather than one replacing the other (Vail & Looper 2015), the living Ch'orti' Holy Saturday fire-drilling tradition, and the Aztec New Fire Ceremony — which turns out not to be a distinct Aztec invention but part of the same widespread Postclassic Mesoamerican pattern. Linked from Toj's exec summary. This is a first pass, explicitly meant to be built on further, not a finished page — has its own "Open questions" section for that purpose.

---

## 2026-08-19 — Claude chat — Van Akkeren research pass: Toj, Tijax, and Fire Ritual pages all substantially expanded
- `glyph-and-energy.html` (Toj): major new subsection on ethnohistorian Ruud van Akkeren's direct primary-source research — a real, documented historical lineage (the Toj family of Late Postclassic Rab'inal, likely first baptized as don Gaspar Toj under Bartolomé de las Casas) who introduced the Tojil cult into the highlands; a genuine textual pairing of Tojil as "9 Toj 1 Tijax"; and a documented Nahuatl etymology (*chalchiuhatl*, "precious water") explicitly glossed as the blood of human sacrifice — real academic backing for the blood-sacrifice reading raised earlier, not just inference.
- `glyph-and-energy.html` (Tijax): upgraded the existing inferred Tohil/Tezcatlipoca connection to a direct, textually-documented one — "9 Toj 1 Tijax" is the deity's own recorded name, plus a note on Tojil's colonial-era syncretism into Saint Paul, known locally as "1 Tijax, 1 Flint Knife."
- `fire-ritual.html`: new section, "The K'iche' Great Shield Dance" — a real, dated (1426) K'iche' parallel to the Aztec New Fire Ceremony at the same 52-year scale, recovered from primary sources. Exec summary and Open Questions updated accordingly; van Akkeren flagged as a source to check against future signs generally, not just these two.
- Saved to memory: van Akkeren flagged for ongoing use.

---

## 2026-08-20 — Claude chat — Tz'i' complete; sources.html expanded; two outstanding TODOs resolved
- **Tz'i' glyph and full research done** (17 of 20 signs now complete). Glyph redrawn on `cholqij.html`/`index.html` to match reference images (dog-head profile: eye, snout, teeth, ear). Full `glyph-and-energy.html` entry: a genuine four-way cross-cultural convergence (K'iche', Yucatec, Nahuatl, and Mixtec traditions all independently naming this day position after a canine), the Xolotl psychopomp connection with real archaeological support (dog burials at Kaminaljuyú and Teotihuacán), and a direct Popol Vuh link — Tz'i' named as guardian of Ixmukane's milpa, tying directly to Aj's page.
- **`sources.html` substantially expanded**: added van Akkeren, Garry Sparks' *Rewriting Maya Religion*, and a full new "Ethnography & ethnohistory" category for the sources sent this morning (Thomas Hart, Garrett Cook x2 plus his pending pieces, Kenneth Johnson's two books, Evon Vogt, John Watanabe, Dennis Tedlock's Popol Vuh translation, mymayansign.com), plus the Xolotl/dog-psychopomp sources and Aprende Guatemala from the Tz'i' research.
- **Both outstanding TODOs from Aug 19 resolved on `fire-ritual.html`**: the living K'iche' fire ceremony is no longer described as bloodless — a firsthand account of pigeon sacrifice (8/9 B'atz' New Year, cleansing ceremonies, 13th-birthday ceremonies) is now on the page, flagged as personal testimony rather than secondary-sourced. The ceremonial-materials note is expanded well beyond "candles and incense" (real academic source: Menchú 2012) — framed explicitly as a shared vocabulary with real regional and personal variation, not a fixed checklist.
- Footnote renumbering done carefully throughout `fire-ritual.html` to keep everything aligned after the insertions.

---

## 2026-08-20 — Claude chat — Tz'i' checked against accumulated new sources (van Akkeren, Kenneth Johnson)
- Correction to the previous entry: Tz'i' had been built from fresh general searches only, without specifically cross-checking it against the flagged-sources list (van Akkeren, the Aug 20 ethnography sources) — this fills that gap, per the daily-review method (check the current day's sign against accumulated new material as a required step, not optional).
- `glyph-and-energy.html`: no direct van Akkeren/Tz'i' connection found, but a real, direct one from Kenneth Johnson's own "Jaguar Wisdom" writing — his note that Tz'i's "licentious" reputation can undergo "a complete shift or transformation" independently names the same enantiodromia principle this page has tracked since Imox, from a daykeeper-tradition source rather than an outside overlay. Added to the Jungian section.
- Tangential finding worth a look later, not yet acted on: van Akkeren's own FAMSI-hosted report gives the Tojil/Saint Paul syncretism figure's name as "Jun Tixac" ('One Blade Flint') rather than the "1 Tijax" phrasing currently on Tijax's page — may be a transliteration variant, may need reconciling. Flagged, not fixed.

---

## 2026-08-21 — Claude chat — B'atz' glyph and full refresh; sources.html gaps closed; K'iche' numerals on main card
- `cholqij.html` / `index.html`: B'atz' glyph redesigned to match new reference images (a monkey-face reading — brow mark, flanking eye/cheek shapes, narrowing snout — fitting given B'atz's own Hun B'atz'/monkey mythology). **New standing change: the trecena numeral (and year-bearer numeral) now display as K'iche' number words (Jun, Kieb', Oxib'... through Oxlajuj) instead of digits, via a lookup array — applies automatically to all 13 numbers going forward, not just a one-off fix.**
- `glyph-and-energy.html` (B'atz'): full refresh against accumulated new sources. Real find: a University of Virginia academic source (Multepal) points directly to van Akkeren's 2003 analysis reading the Hun B'atz'/Hun Chowen myth as encoding a real political rivalry between the Kaweq lineage and the ruling dynasties of Verapaz — same "real history behind the myth" pattern already found on Toj's and Tijax's pages. Also added: AtitlanVida's direct citation of Tedlock's *Time and the Highland Maya* for the Wajxaqib' B'atz' ceremony at Lake Atitlán; Christenson's precise etymological footnote (Chouen/chuen/aj chuen); Kenneth Johnson's own Jaguar Wisdom site; and mayadaykeeper.me, flagged with an honest caveat where its "B'atz' as one of the 4 Mam" claim doesn't match the year-bearer math already established on K'at's page.
- `sources.html`: closed a real gap — **AtitlanVida was completely missing** despite being one of the most-cited sources across the whole project. Also added: Smithsonian NMAI, Mythic Archive, Multepal, mayadaykeeper.me, and Kenneth Johnson's Jaguar Wisdom site as its own entry distinct from his Mayan Majix syndication.

---

## 2026-08-21 — Claude chat — B'atz': ancient myth vs. K'iche'-specific history, properly separated
- `glyph-and-energy.html` (B'atz'): per a direct request to be careful distinguishing van Akkeren's specific K'iche' political reading from the older pan-Mayan mythic substrate it's layered onto, the Academic section now explicitly separates the two. New source: Holley Moyes, Allen J. Christenson & Frauke Sachse (eds.), *The Myths of the Popol Vuh in Cosmology, Art, and Ritual* (University Press of Colorado, 2021) — a dedicated academic volume tracing Hero Twins imagery back to Preclassic Izapa and even Teotihuacán, confirming the monkey-artisan myth predates and extends beyond any one K'iche' lineage. Van Akkeren's own broader framing (from a 2016 interview) — two ancient pan-Mesoamerican paradigms as substrate, with the Popol Vuh's specific K'iche' authors writing their own lineage's political history onto it — is now cited directly rather than implied.
- `sources.html`: added the Moyes/Christenson/Sachse volume.

---

## 2026-08-21 — Claude chat — Correction: B'atz's Kaweq/Verapaz claim removed; correct material moved to Ajpu
- `glyph-and-energy.html` (B'atz'): the specific "Kaweq lineage vs. Verapaz dynasties" claim didn't hold up when the underlying van Akkeren paper (checked directly, only its abstract accessible — full text paywalled) turned out to describe a different argument (an authorship/political-faction dispute over who wrote the Popol Vuh). The claim is removed rather than left standing on a secondhand citation that couldn't be verified; van Akkeren's general, well-documented method (myth encoding real K'iche' lineage/political history) stays, without pinning it to this specific unverified claim.
- `glyph-and-energy.html` (Ajpu): the Rabinal Achi / "Sun Hero" material — which fits Ajpu's solar meaning much better than B'atz's monkey-artisan story — moved here instead, in van Akkeren's own words (his course description directly states the Rabinal Achi dramatizes "the death of Maize and Sun Hero"), plus the real, documented Q'eqchi'→Poq'om→K'iche' political layering of the Rabinal valley itself.
- `sources.html`: van Akkeren entry updated with an honest note about the correction — flagged directly as an instance of catching and fixing a secondhand-citation mismatch rather than letting it stand.

---

*New entries go above this line, below the most recent one.*
