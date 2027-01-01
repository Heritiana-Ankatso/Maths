# SYLLABUS-CHECK — lesson topics vs official public programmes

Internal file, not published. Written 2027-01-01. Lessons read: all `content/lessons/*.mjs` (147 lessons: francais 41, malagasy 38, ib 10, pearson 10, sat 10, olympiade 9, universite 9; plus keyword greps on lesson text). Coverage is judged from lesson title, level and keyword searches of the lesson text, not from a full read of each lesson. "Partial" means part of the item is taught, or it is taught only on another track or at another level. At the time of the check `content/lessons/fr-ib-pearson.mjs` had a syntax error because someone was mid-edit. I checked the other files one by one, so the FR-translation blocks for IB/Pearson were not re-read.

Housekeeping: the id `continuite-tvi` exists twice (track `francais` in francais-c.mjs and track `universite` in universite-b.mjs). Make sure routing/search does not collide.

## 1. Sources (what was actually read)

| # | Source | URL | What I read |
|---|---|---|---|
| F1 | France, cycle 4 programme (5e-4e-3e), Annexe 2 of the arrêté of 18 Feb 2026, BO n°10 of 5 Mar 2026 | https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf and https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A | Full topic list per year, read. **Applies from 2026-27 for 5e, 2027-28 for 4e, 2028-29 for 3e.** So this year 4e and 3e still follow the 2015/2018 programme. I did not read that older text. Its main topics are very close to the new one (Thalès, Pythagore, trigonométrie, fonctions, statistiques). The PDF itself shows no date. |
| F2 | France, cycle 3 programme (includes 6e), Annexe 2 | https://www.education.gouv.fr/sites/default/files/ensel620_annexe2-v2.pdf (linked from BO n°16, 17 Apr 2025, https://education.gouv.fr/bo/2025/Hebdo16/MENE2504620A) | The 6e sections were read (first about 100k characters). The PDF itself shows no date. The BO n°16 page was found in search results but I did not open it. I infer this is the 2025 programme from the URL and search results; I did not see an application date. |
| F3 | France, Seconde GT maths programme, annexe (arrêté 17 Jan 2019, BO spécial n°1, 22 Jan 2019) | https://education.gouv.fr/media/23669/download ; arrêté page https://www.education.gouv.fr/bo/19/Special1/MENE1901631A.htm | Topic list read. The annexe shows no date. |
| F4 | France, Première spécialité maths, annexe (BO spécial n°1, 22 Jan 2019) | https://education.gouv.fr/media/11378/download | Topic list read. The annexe shows no date. The arrêté page MENE1901632A appeared in search results but I did not open it. |
| F5 | France, Terminale spécialité maths (BO spécial n°8, 25 Jul 2019, arrêté 19 Jul 2019) | https://education.gouv.fr/media/11546/download ; arrêté page https://www.education.gouv.fr/bo/19/Special8/MENE1921246A.htm | Topic list read. It is dated June 2019 in the text. The direct cache.media PDF was NOT fetchable (robots.txt unreachable). |
| F6 | Maths expertes (Terminale option) | — | NOT read. Complex numbers belong to this option, not to the Terminale spécialité core. |
| M1 | Madagascar MEN site | https://www.education.gov.mg/ ; https://www.education.gov.mg/ressources/textes-officiels/ | Read. There is no maths programme there (only laws, school calendar, statistics). |
| M2 | Madagascar MEN digital library | http://plateforme.education.mg/bibliotheque-numerique/course/index.php (and `?categoryid=507`, `508`) | Read. It shows categories "Programme d'études (PE)", "Répartition annuelle (RAPE)", "Fascicule de ressources pédagogiques (FRP)", classes T6-T12, and a "Mathématiques" filter. The document list loads dynamically and I could not see any maths document. **No maths programme text obtained.** |
| M3 | Press: L'Express de Madagascar, "Le nouveau programme de mathématiques en 7e interroge les enseignants" (Oct 2026) | https://www.lexpress.mg/2026/10/enseignement-le-nouveau-programme-de.html | Read. Secondary source. It says new 7e content for 2026-27 adds algebra (numerical sequences, rank, proportionality tables), data handling and experimental probability. The ministry's own text had not reached the paper. |
| M4 | Press via AllAfrica, 10 and 13 Oct 2026 | https://fr.allafrica.com/stories/202610100017.html ; https://fr.allafrica.com/stories/202610130225.html | Read. Teachers say several versions of the new programmes circulate on WhatsApp/Facebook and the official reference is unclear. The BEPC 2027 has two subject sets (older "Programme scolaire" PS vs new "Programme d'études" PE). No maths content is given. |
| M5 | Scribd "Programme 2nde" etc. | https://fr.scribd.com/document/528893667/Programme-2nde | Read: not identifiable as an official MEN document (no issuer or date, no content visible). **Not used.** |
| M6 | BEPC / BACC maths syllabus or annales | — | **Nothing official found.** I did not look at past papers. |
| I1 | IB DP Mathematics: analysis and approaches guide (first assessment 2021; published Feb 2019, updated Nov 2020) | https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/dp-mathematics-analysis-and-approaches-guide-en.pdf | Topics 1-3 (SL + AHL) read in detail. **Topics 4 (Statistics and probability) and 5 (Calculus) were not readable through the fetch tool** (titles and hours only). |
| I2 | IB DP Mathematics: applications and interpretation guide (same versions) | https://ibo.org/globalassets/new-structure/university-admission/pdfs/dp-mathematics-applications-and-interpretation-guide-en.pdf | Only topics 1-2 and part of the AHL list read. |
| P1 | Pearson Edexcel International GCSE Mathematics A (4MA1), Issue 2, Nov 2017 (first exam June 2018) | https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-a.pdf | Foundation and Higher content list read. |
| P2 | Pearson Edexcel International A Level Mathematics, Issue 3, April 2019 (first teaching Sept 2018) | https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf | Only a unit-level list (P1-P4) was extracted: theme headings, no detailed content. |
| S1 | College Board, SAT math content domains | https://satsuite.collegeboard.org/higher-ed-professionals/sat-validity/content-domains ; https://satsuite.collegeboard.org/sat/whats-on-the-test/math | Four domains and their skill lists read (20 skills). |
| S2 | College Board, Assessment Framework for the Digital SAT Suite (Version 4, Sept 2026) | https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf | Only the domain names were readable (truncated). Question shares not read. |

Important limit: the tool reads each PDF through a summarising model and truncates around 100k characters, so topic lists come from summaries. They are reliable enough for topic-level matching but not word-for-word.

## 2. Coverage matrices

Legend: ✓ taught. ◐ partial (part of the item, or other track/level). ✗ MISSING.

### 2.1 Track `francais`

**Cycle 3, 6e (F2) — 17 items: 9 ✓, 3 ◐, 5 ✗**

| Official topic | Lesson(s) |
|---|---|
| Whole numbers and decimals (operations, ordering, rounding) | ✓ fractions-decimaux |
| Fractions (quotient, equivalence, comparison, addition) | ✓ fractions-decimaux |
| Percentages | ✓ proportionnalite-pourcentages |
| Proportionality (linearity, tables, scales) | ✓ proportionnalite-pourcentages |
| Lengths, perimeter incl. disc | ✓ perimetres-aires-disque |
| Areas | ✓ perimetres-aires-disque |
| Perpendicular bisector, circle, bisector | ✓ symetrie-axiale-mediatrice, triangles-inegalite-droites-remarquables |
| Axial symmetry | ✓ symetrie-axiale-mediatrice |
| Probability 0-1, equiprobability | ✓ probabilites-equiprobabilite (it is titled Troisième → Seconde, so it is above the official 6e level) |
| Volumes in cm³ (cube assemblies) | ◐ volumes-solides (4e-3e level) |
| Triangles: construction, angle sum, circumcircle | ◐ triangles-inegalite-droites-remarquables (angle sum only on the MG track) |
| Solids: identify, vision in space | ◐ volumes-solides |
| Algebraic thinking (missing-number equalities, calculation programs, bar models) | ✗ |
| Angles: measure, construct | ✗ (MG zoro-telozoro covers the triangle angle sum only) |
| Durations and time | ✗ |
| Data surveys, tables and charts | ✗ on this track (MG diagrama-statistika covers it) |
| Computational thinking (Scratch-type sequences, loops) | ✗ |

**Cycle 4, 5e-3e (F1) — 28 items: 15 ✓, 6 ◐, 7 ✗**

| Official topic | Lesson(s) |
|---|---|
| Relative numbers | ✓ nombres-relatifs |
| Powers, scientific notation | ✓ puissances |
| Square roots | ✓ racines-carrees |
| First-degree equations | ✓ equations-premier-degre |
| Expanding, factorising, identities, product-zero | ✓ calcul-litteral-developper-factoriser, identites-remarquables |
| Multiples, divisors, PGCD, primes | ✓ pgcd-arithmetique |
| Volumes and areas of solids (prism, cylinder, pyramid, cone, sphere); disc | ✓ volumes-solides, perimetres-aires-disque |
| Triangles: medians, heights, perpendicular bisectors, circumcircle, inequality, area | ✓ triangles-inegalite-droites-remarquables |
| Pythagoras (converse included) | ✓ pythagore |
| Thalès | ✓ thales |
| Trigonometry in a right triangle | ✓ trigonometrie-triangle-rectangle |
| Mean and median | ✓ statistiques-moyenne-mediane |
| Equiprobability | ✓ probabilites-equiprobabilite |
| Proportionality, percentages | ✓ proportionnalite-pourcentages |
| Linear and affine functions | ✓ fonctions-affines |
| (Not in F1, but taught) systems of 2 equations | systemes-deux-equations |
| Divisibility (criteria 2/3/5/9), Euclidean division | ◐ pgcd-arithmetique (criteria not found by search) |
| Rational numbers (operations, irreducible form) | ◐ fractions-decimaux (Sixième level; operations are in MG operasiona-fraction) |
| Coordinates on a line and in the plane | ◐ fonctions-affines, vecteurs-repere (Seconde level) |
| Translations and vectors (3e) | ◐ vecteurs-repere (Seconde level); MG translation-vektera |
| Probability of events, union, complement, two-stage experiments | ◐ probabilites-equiprobabilite |
| Square function, graphical solving | ◐ fonctions-reference (Seconde level) |
| Inequalities ax ≥ b | ✗ on this track (MG tsy-fitoviana) |
| Spatial representation: perspective drawings, nets, sections, unit conversions | ✗ |
| Half-turn (central symmetry) | ✗ |
| Angles and parallel lines (alternate/corresponding angles) | ✗ on this track (MG parallelogramma touches it) |
| Parallelograms | ✗ on this track (MG parallelogramma) |
| Statistics: quartiles, box plots, cumulative counts, weighted mean | ✗ (search for "quartile" or "boîte" finds nothing) |
| Computational thinking (conditionals, variables, loops) | ✗ |

**Seconde GT (F3) — 15 items: 5 ✓, 7 ◐, 3 ✗**

| Official topic | Lesson(s) |
|---|---|
| Vectors, coordinates, collinearity, determinant | ✓ vecteurs-repere |
| Lines: equations, slope, systems | ✓ equations-droites, systemes-deux-equations |
| Reference functions | ✓ fonctions-reference (cube is not in the lesson) |
| Percentages, successive/reverse changes | ✓ proportionnalite-pourcentages |
| Finite probability models | ✓ probabilites-equiprobabilite |
| Reals, intervals, absolute value | ◐ fonctions-reference, nombres-relatifs |
| Primes, irreducible fractions, irrational numbers | ◐ pgcd-arithmetique, racines-carrees |
| Identities, fractional expressions, (in)equations | ◐ calcul-litteral…, equations-premier-degre |
| Variations, tables, extrema, sign tables | ◐ signe-inequations (Première level), derivee-variations |
| f(x)=k, f(x)<k, f(x)=g(x) graphically | ◐ fonctions-reference |
| Statistics: weighted mean, standard deviation, interquartile range | ◐ statistiques-moyenne-mediane (mean/median only) |
| Sets and logic | ◐ universite/logique-ensembles (university level) |
| Plane geometry problems (orthogonal projection, optimisation) | ✗ |
| Sampling, law of large numbers | ✗ |
| Algorithmics and Python | ✗ |

**Première spécialité (F4) — 13 items: 7 ✓, 2 ◐, 4 ✗**

| Official topic | Lesson(s) |
|---|---|
| Sequences (arithmetic, geometric, intuitive limit) | ✓ suites-arithmetiques-geometriques |
| Second degree (forms, discriminant, sign) | ✓ second-degre, signe-inequations (Héron's method not seen) |
| Derivative number, tangent | ✓ nombre-derive |
| Derivative function, variations, extrema | ✓ derivee-variations |
| Exponential function | ✓ exponentielle |
| Dot product (Al-Kashi, medians) | ✓ produit-scalaire |
| Conditional probability, independence, trees, total probability | ✓ probabilites-conditionnelles |
| Trigonometric functions (circle, parity, periodicity) | ◐ cercle-trigonometrique (parity/periodicity not found by search) |
| Coordinate geometry: lines and circle equations, parabola | ◐ equations-droites; circle equations only on the SAT/Pearson tracks |
| Random variables, expectation, variance, standard deviation | ✗ |
| Simulation, sampling | ✗ |
| Algorithmics, Python | ✗ |
| Logic and set vocabulary | ✗ (university level only) |

**Terminale spécialité (F5) — 15 items: 7 ✓, 3 ◐, 5 ✗**

| Official topic | Lesson(s) |
|---|---|
| Combinatorics, binomial coefficients, Pascal | ✓ denombrement-pascal |
| Limits of sequences (squeeze theorem, monotone bounded) | ✓ limites-suites |
| Limits of functions, asymptotes | ✓ limites-fonctions-asymptotes |
| Continuity, intermediate value theorem | ✓ continuite-tvi |
| Natural logarithm | ✓ logarithme-neperien |
| Primitives and integral (definition, fundamental theorem, linearity, Chasles) | ✓ primitives-integrale |
| Bernoulli scheme, binomial distribution | ✓ loi-binomiale |
| Vectors, lines, planes in space (orthogonality, parametric lines, plane equations) | ◐ espace-droites-plans ("parametric" not found by search) |
| Sums of random variables, Bienaymé–Tchebychev, law of large numbers | ◐ loi-binomiale |
| Proof by induction and other reasoning | ◐ universite/recurrence (university level) |
| Composition, second derivative, convexity | ✗ |
| Derivatives of sin and cos; trigonometric equations | ✗ |
| Differential equations y' = ay + b | ✗ |
| Integration by parts, mean value, area between curves | ✗ |
| Algorithmics with lists | ✗ |

Taught but outside the core official list: `nombres-complexes` (Maths expertes option, which I did not read).

### 2.2 Track `malagasy`

**No official Malagasy programme text could be found or read (M1-M6), so no coverage fraction can be computed and no matrix against an official list is given.** Please do not invent one.

What the 38 lessons cover (inventory only, not a comparison): fractions and decimals, relatives, powers and roots, proportionality and percentages, equations and inequalities, systems, calculation with letters, areas/perimeters/volumes, triangles/parallelogram/symmetry, Pythagoras, Thalès, trigonometry, statistics with diagrams, probability, translations and vectors, then at lycée: vectors, line equations, reference functions, second-degree sign, counting, sequences, limits, derivative, exp/ln, conditional probability.

The press says the 7e programme is being revised for 2026-27 (algebra/sequences, data, experimental probability; M3). Our `fraction`/`proportionnalite`/`diagrama-statistika`/`mety-hitranga` lessons are related, but I cannot verify a match. The MG lessons contain `fr` text; their levels ("Fondamentaux", "Intermédiaire", "Lycée · …") are not official class names.

### 2.3 IB DP (I1, I2) — the site has 10 lessons

Rows below cover AA Topics 1-3 (where I read the guide): 5 row groups ✓, 5 ◐, 3 ✗; this is a coarse grouping, not an item count. **Topics 4-5 were not readable**, so I only give lesson-to-topic-name notes, not a fraction.

| AA topic (read) | Lesson(s) |
|---|---|
| Sequences and series (SL 1.2) | ✓ ib-sequences |
| Exponents and logarithms (SL 1.4 + 2.x exponential/log functions) | ✓ ib-exponential |
| Quadratics, transformations of graphs (SL 2.x) | ✓ ib-quadratics, ib-transformations |
| Sine and cosine rules, triangle area (SL 3.2) | ✓ ib-cosine-rule |
| Graphs of circular functions (SL 3.7) | ✓ ib-trig-graphs |
| Vectors, dot product, lines (AHL 3.12-3.14) | ◐ ib-vectors (AHL content; did not verify every sub-item) |
| Unit circle, identities, solving trig equations (SL 3.5, 3.6, 3.8) | ◐ ib-trig-graphs |
| Infinite geometric series, financial applications (SL 1.6) | ◐ ib-sequences (search found mentions of "infinite" and "compound" in ib.mjs; not verified as a full treatment) |
| Functions: domain/range/inverse/composite, rational functions (SL 2.x) | ◐ ib-transformations (partly), otherwise ✗ |
| Binomial theorem (SL 1.7) | ◐ ib-binomial is the binomial distribution, not the expansion |
| Scientific notation, proof (SL 1.1, 1.5) | ✗ |
| Lines and gradients (SL 2.1), 3D geometry (SL 3.1), radians/arc/sector (SL 3.4) | ✗ |
| AHL: complex numbers, induction, partial fractions, systems of 3 equations, compound angles, matrices (AI) | ✗ |

Topics 4-5 by name only: Statistics and probability has ib-binomial; Calculus has ib-derivative and ib-integration. Everything else in those topics (regression, normal distribution, hypothesis tests, chain/product rules, etc. — from my own knowledge, not read here) is not taught. AI (applications and interpretation) was barely read and is not compared.

### 2.4 Pearson (P1, P2) — 10 lessons

**International GCSE 4MA1 — 19 area rows: 6 ✓, 4 ◐, 9 ✗**

| Topic | Lesson(s) |
|---|---|
| Simultaneous equations | ✓ pearson-simultaneous |
| Angle properties | ✓ pearson-angles |
| Pythagoras | ✓ pearson-pythagoras |
| Trigonometry: sine/cosine rule, area ½ab sin C, bearings | ✓ pearson-triangle-area |
| Transformations | ✓ pearson-transformations |
| Vectors | ✓ pearson-transformations |
| Quadratic equations | ◐ pearson-simultaneous (linear + quadratic) |
| Graphs/functions, trig graphs | ◐ pearson-trig-graphs |
| Calculus (differentiation, stationary points) | ◐ pearson-differentiation (A level lesson) |
| Circle theorems | ◐ pearson-circle-theorems ("angle at the centre" only) |
| Number (fractions, surds, bounds, standard form, ratio, percentages) | ✗ |
| Algebra manipulation, inequalities, proof | ✗ |
| Sequences | ✗ |
| Polygons, congruence, symmetry | ✗ |
| Mensuration (area, volume, sector, sphere, cone) | ✗ |
| Similarity | ✗ |
| Constructions | ✗ |
| Statistics (averages, histograms, cumulative frequency) | ✗ |
| Probability (trees, conditional) | ✗ |

**International A Level — P1–P4 theme level (11 rows): 2 ✓, 2 ◐, 7 ✗.** Only the theme headings were extracted, not the detailed content, so even this comparison is coarse.

| Theme | Lesson(s) |
|---|---|
| Coordinate geometry (circles and lines) | ✓ pearson-circle-line |
| Differentiation (tangents, normals, stationary points) | ✓ pearson-differentiation |
| Trigonometry | ◐ pearson-trig-graphs |
| Vectors | ◐ pearson-transformations (IGCSE level) |
| Proof, algebra and functions, sequences and series, binomial expansion, exponentials and logarithms, integration, numerical methods | ✗ on this track (some overlap on the IB track) |

`pearson-normal` belongs to the statistics units, not P1-P4.

### 2.5 SAT (S1) — 20 skills: 11 ✓, 2 ◐, 7 ✗

| Skill | Lesson(s) |
|---|---|
| Systems of two linear equations | ✓ sat-linear-systems |
| Linear inequalities | ✓ sat-inequalities |
| Nonlinear equations/systems | ✓ sat-quadratics |
| Nonlinear functions (exponential) | ✓ sat-exponential |
| Ratios, rates, units | ✓ sat-percent-rates |
| Percentages | ✓ sat-percent-rates |
| One-variable data | ✓ sat-statistics |
| Two-variable data, scatterplots | ✓ sat-scatter |
| Probability | ✓ sat-probability (conditional probability not clearly covered) |
| Right triangles and trigonometry | ✓ sat-right-triangles |
| Circles | ✓ sat-circles |
| Linear equations in two variables; linear functions | ◐ sat-linear-systems, sat-scatter |
| Area and volume | ◐ (volumes-solides exists on the francais track only) |
| Linear equations in one variable | ✗ |
| Equivalent expressions | ✗ |
| Lines, angles, triangles | ✗ |
| Inference, margin of error, observational studies | ✗ (3 skills) |

## 3. Conclusions per track

| Track | Official list used | Approx. coverage (✓ only / ✓+◐) | Main gaps |
|---|---|---|---|
| francais 6e | F2, cycle 3 (2025 programme) | 9/17 (53%) / 12/17 (71%) | angles, time, algebraic thinking, data, computational thinking |
| francais 5e-3e | F1 (2026 programme; 4e/3e not yet in force) | 15/28 (54%) / 21/28 (75%) | quartiles and box plots, central symmetry, nets and sections, angles and parallels, inequalities, computational thinking |
| francais Seconde | F3 | 5/15 (33%) / 12/15 (80%) | algorithmics/Python, sampling, geometry problems, sets and logic |
| francais Première spé | F4 | 7/13 (54%) / 9/13 (69%) | random variables and standard deviation, simulation, Python, logic |
| francais Terminale spé | F5 | 7/15 (47%) / 10/15 (67%) | convexity, sin/cos derivatives, differential equations, integration by parts, lists/Python |
| malagasy | none found | **cannot be computed** | — |
| ib | guide partly read | only Topics 1-3 compared; 10 of 13 row groups ✓ or ◐ (coarse); Topics 4-5 unknown | stats beyond the binomial, most of AHL, proof |
| pearson IGCSE | P1 | 6/19 (32%) / 10/19 (53%) | almost all Number, Statistics and Probability, mensuration |
| pearson IAL | P2 (themes only) | 2/11 / 4/11 | algebra, sequences, exp/log, integration, binomial, proof |
| sat | S1 | 11/20 (55%) / 13/20 (65%) | linear one-variable, equivalent expressions, geometry basics, statistical inference |

Overall the French lycée and collège lessons are sound on the headline topics and weak on statistics beyond mean/median, algorithmics/Python, logic/proof, and geometry of the space/angles at collège. The olympiade and université tracks are enrichment and have no official list.

### Is it honest to say "compared with the official programme"?

- **Yes, with a qualifier** for the French national track (collège to Terminale spé). We compared our list of lesson topics with the public programmes cited in §1, and the comparison shows partial coverage. Do not say "follows", "aligned with" or "covers" the programme. Say that we compared, and link to or name the source. For 4e and 3e, be clear that the 2026 programme is the one read, and it only comes into force in 2027-28 and 2028-29.
- **No** for the Malagasy track. We could not find or read an official MEN maths programme, and the public record shows versions circulating unofficially (M4). The only safe statement is that the lessons are based on common collège/lycée topics and that no comparison with the official programme was made. Say nothing about the BEPC/BACC.
- **Only in part** for IB (Topics 1-3 read, 4-5 not), Pearson (Intl GCSE 4MA1 topic list read; IAL only theme headings) and SAT (skill list read). Use "a selection of topics from …", never "the programme".
- **No** for olympiade and université.

### Suggested wording

Français (France track, shown on the track page):
> « Ces leçons ont été comparées aux programmes officiels publiés de l’Éducation nationale (cycles 3 et 4, Seconde, Première et Terminale de spécialité). Elles n’en couvrent qu’une partie : voir la liste des sujets manquants. Ce site n’est pas un outil officiel et ne remplace pas votre cours. »

Français (Madagascar track):
> « Ces leçons portent sur des notions classiques du collège et du lycée. Elles n’ont pas été comparées au programme officiel du ministère malgache, dont nous n’avons pas trouvé de texte public. »

Français (IB / Pearson / SAT):
> « Sélection de sujets proches des programmes IB, Pearson (International GCSE / A level) et College Board. Ce n’est pas une couverture complète du programme officiel, et ce site n’est affilié à aucune de ces organisations. »

English (France track):
> "These lessons have been compared with the published French national programmes (cycles 3 and 4, Seconde, and the Première and Terminale specialist maths courses). They cover only part of each programme. This site is not an official resource and does not replace your course."

English (Madagascar):
> "These lessons cover standard collège and lycée topics. We could not find an official public maths programme from the Malagasy ministry, so no comparison with it has been made."

English (IB / Pearson / SAT):
> "A selection of topics close to the IB, Pearson (International GCSE and A level) and College Board syllabuses. It is not a complete coverage of any of them, and this site is not affiliated with those organisations."

Malagasy (only if a native speaker checks it; I am not fully confident in the grammar — the claim should stay the same as the French):
> « Ireto lesona ireto dia momba ny lohahevitra mahazatra amin’ny CEG sy lisea. Tsy mbola nampitahaina tamin’ny fandaharam-pianarana ofisialin’ny Minisiteran’ny Fanabeazam-pirenena izy ireo, satria tsy nahita lahatsoratra ofisialy misokatra izahay. »

### Next steps, ranked by impact
1. Remove or soften any existing "conforme au programme" / "aligned" claims; use the wording above.
2. If the user wants to claim Malagasy alignment: ask for the official PE/PS maths documents (the digital library at plateforme.education.mg has the category, but its document list did not load for me). Then redo §2.2.
3. Priority missing lessons: French statistics (quartiles, box plots, standard deviation), random variables (Première), convexity and sin/cos derivatives (Terminale), algorithmique/Python, angles and parallels (collège), geometric problems and sampling (Seconde), IB Topics 4-5 review.

> Update: after this check, 20 more French lessons were added (angles and parallels, central symmetry, coordinates, quartiles and standard deviation, sampling, algorithmics, logic, nets and sections, rotations and homotheties, linear functions, trigonometric derivatives, convexity, differential equations, integration by parts, random variables, fluctuation, decimal logarithm, recurrence, planes in space, congruences). The gap list above predates them.
