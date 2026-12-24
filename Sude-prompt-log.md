# Campus Links · Sude Akat’s AI prompt log

**CENG 383 · Project II | Sude Akat | 24 December 2026 | OpenAI Codex (GPT-6)**

Sude's original Turkish requests appear below. Codex expanded the English notes using the visible conversation, project files and Git history in entry 20. Entries 10a, 10b and 12a were added during earlier consolidation. Entry 15 preserves an excerpt and links the supplied README.

**Evidence status.** Sude's observations are identified separately from automated checks. Full session exports or share links, personal review and learner observations are pending. The temporary tests in 10a and 10b ran in memory. Their scripts were not saved.

[Team index](docs/log.md) · [Ceren’s log](Ceren-prompt-log.md) · [Saved test results](tests/results.txt) · [Project report](docs/report.pdf)

## 1. Start algorithm tasks from PDF

Prompt (exact text) — Bu PDF benim algoritma ödevim ceren ile birlikte yapıyoruz ben algoritma kısmını Ceren arayüz kısmını yapacak  JavaScript kullanacağız aşağıda benim görevlerim var PDF'i incele ve görevlerime göre bu ödevi yapmaya başlayalım

1. Graph veri yapısı
2. Min Heap
3. Priority Queue
4. Prim algoritması
5. Stale Entry kontrolü
6. Minimum Spanning Forest desteği
7. Terminal çalışma modu
8. T1–T5 testleri
9. Bir özgün test
10. Step Recorder
11. Kullanıcı seçimlerinin doğruluğunu kontrol etme
12. Stage 6 öğretim içeriği ve quiz
13. Algoritmanın performans kontrolü
14. Ceren'in arayüzüyle algoritmanın entegrasyonu
15. Prompt Log ve AI hatalarının kaydedilmesi
16. Raporun algoritma ve test bölümleri
17. Kişisel Reflection
18. GitHub commit ve push işlemleri

**Implementation and review.** The [core](core.mjs) stores both directions of each edge and keeps its ID so parallel roads remain distinguishable. The binary heap holds (key, vertex) pairs. A better offer creates a new pair. The pop guard skips obsolete entries before adding a cost. When the queue empties, the next unseen vertex starts a new tree. The [CLI](prim.mjs) runs the same algorithm without recording classroom snapshots.

**Original cases.** [T11](tests/T11.txt) isolates the starting vertex and the last vertex. The remaining tree costs 2 + 4 = 6. [T12](tests/T12.txt) contains a negative self-loop and parallel edges. The chosen links cost −2 and 3, giving 1. These cases test whether the algorithm restarts and whether it can reject a very cheap edge that connects no new vertex.

**Checks.** Codex ran both suites. Human checks pending. [Related commit 4bb7b11](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/4bb7b11)

## 2. Check progress

Prompt (exact text) — tamam şimdi eksik kalanlar neler ve yaptığın testlerin sonuçlarını göster

**Implementation and review.** The initial suite covered T1–T10 and two additional graphs. The runner compared weight, edge count and connectivity for every case. T10 took 187.5 ms in this session. The later integrated suite added Ceren's graph, bringing the total to 13.

**Checks.** T10 187.5 ms, both suites passed. [Related commit 4bb7b11](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/4bb7b11)

## 3. Clarify scope

Prompt (exact text) — sunum ve demo videosu çekmicez

**Implementation and review.** Sude set the scope of this work. The handout still lists a video. The conversation does not establish whether the instructor waived that requirement.

**Checks.** Compared with handout.

## 4. Continue report and implementation

Prompt (exact text) — rapor hazırlicaz ama sunmicaz demo da yok şimdi kalanları yapalım

**Implementation and review.** The first report draft included the running time, the actual Prim function and the saved outputs. The recorder tests exposed two display problems. The root highlighted an unexecuted cost update, and Back could display the heap's default vertex after a different tied choice. The error record below explains both fixes.

**Checks.** Codex ran T1 trace, T7 replay, both suites. [Related commit 205f435](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/205f435)

## 5. Course comparison

Attachments — CENG383_Disjoint_Sets.pdf, CENG383_Intro_to_Graphs.pptx, CENG383_Prim.pptx, CENG383_Shortest_Paths_From_BFS_to_Dijkstra_FinalVersion.pptx, CENG383_Algorithms_Prim.pdf and CENG383_Algorithms_Kruskal.pdf. No additional text.

**Implementation and review.** The [lesson tests](tests/lesson.mjs) compare vertex order and queue operations with CENG383_Prim.pptx, slides 43–52 and 56–66. T1 had 10 pops including 3 stale entries. T3 had 17 including 7 stale entries. On T1, vertex 4 improved from 7 to 2. The old ticket left the total at 15. The revised explanation distinguishes Prim's single-edge offer from Dijkstra's accumulated path distance.

**Checks.** T1 and T3 compared with Prim slides. [Related commit 7df576a](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/7df576a)

## 6. Investigate an untracked PDF

Prompt (exact text) — git status yaptığımda project_requirements.pdf untracked görünüyor gitignore dosyasında bir eksiklik var sanırım kontrol eder misin

**Implementation and review.** Sude noticed that Git listed the handout as untracked. The original rules covered only generated graphs. The root-specific rule /project_requirements.pdf keeps the local handout out of commits while allowing the [report PDF](docs/report.pdf) to remain tracked.

**Checks.** Codex confirmed the file was untracked before the fix and ignored afterwards. [Related commit b0dcda7](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/b0dcda7)

## 7. Document and verify the fix

Prompt (exact text) — Bu hatayı benim git status ile fark ettiğimi prompt loga ekle düzeltmeyi kontrol et commit ve push yap.

**Implementation and review.** Codex checked the matching rule with git check-ignore and verified that git ls-files still listed docs/report.pdf. Sude requested that the record identify who first spotted the omission.

**Checks.** git check-ignore, git status and git ls-files. [Related commit b0dcda7](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/b0dcda7)

## 8. Preserve performance measurements

Prompt (exact text) — Testlerin çalışma süreleri terminalde görünüyor ama results.txt dosyasına kaydedilmiyor özellikle T10 performansını kanıtlamak için süreleri de kaydetmemiz gerekmiyor mu

**Implementation and review.** The elapsed time appeared in the console but the file contained only algorithm output. The [runner](tests/run.mjs) now constructs one line per test and uses it for both destinations. Starting Node, reading the graph and running Prim are timed. Graph generation is outside the measured interval. The standalone CLI retains the handout's one-line format.

**Checks.** Compared all 12 lines with terminal output and checked the standalone CLI. [Related commit 55a5aee](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/55a5aee)

## 9. Prevent skipped choices

Prompt (exact text) — lesson.mjs de kullanıcı doğru düğümü seçmeden next yapabiliyor mu burda bi eksiklik var gibi geldi bana bi kontrol eder misin otomatik mod bozulmasın ama

**Implementation and review.** On T1, vertex 1 cost 4 while vertex 2 cost 3. The original choose call rejected vertex 1, yet Next advanced to an add frame. The new learner mode holds the decision until a valid choice, including after Back. A separate test advances the automatic mode without a click. Both finish at 24.

**Checks.** Reproduced on T1 and tested both modes. [Related commit 55a5aee](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/55a5aee)

## 10. Verify before publishing

Prompt (exact text) — şimdi bütün testleri tekrar çalıştır bi sorun yoksa raporu da güncelle commit ve push yap

**Implementation and review.** The saved T10 result in [the 12-case run](https://github.com/SudeAkat/Ceng_383_PrimProject/blob/55a5aee/tests/results.txt) was 218.6 ms. Codex checked the PDF against that run. The integrated report uses a later measurement. Timing varies across runs.

**Checks.** 12 CLI cases and lesson suite passed. [Related commit 55a5aee](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/55a5aee)

## 10a. Check tied heap removals

Prompt (exact text) — core.mjs de pop preferred fonksiyonunda eşit ağırlıklı düğümlerden birini seçince heap yapısının bozulma ihtimali var mı farklı örneklerle bi test eder misin hata yoksa kodu değiştirme

**Implementation and review.** The temporary test enumerated tied minima for input lengths up to eight with keys −1, 0 and 1. It checked the selected pair, the remaining entries and the parent-child heap order. A second run mixed pushes and pops. Removing a minimum only requires downward repair because the replacement cannot be smaller than its new parent. No change to core.mjs was needed.

**Checks.** 24,603 tied cases and 30,000 mixed operations passed.

## 10b. Cross-check Prim independently

Prompt (exact text) — prim ve kruskal aynı graf için aynı toplam ağırlığı buluyor ya farklı rastgele graflar oluşturup bizim prim algoritmasının sonucunu bağımsız bi kruskal algoritmasıyla karşılaştırır mısın negatif ağırlıklı bağlantısız ve eşit ağırlıklı graflar da olsun hata yoksa mevcut kodu değiştirme

**Implementation and review.** A separate Kruskal implementation sorted raw edges and joined components with Union-Find. For each of eight graph families, Codex generated 1,000 graphs and ran Prim from two starts. Cases included negative costs, equal weights, disconnected components, isolated vertices, loops and parallel edges. The check compared weight, edge count, component count and connectivity and verified that the selected forest was acyclic. Equal-cost trees may differ in their exact edges.

**Checks.** 8,000 graphs, two starts each, no mismatches.

## 11. Integrate the two branches

Prompt (exact text) — yapmaya başla bi

**Implementation and review.** The merge preserved both branches' histories. The [interface](app.js) replaced the temporary preview with the shared core. Each displayed frame groups a removal with its key updates. Lesson 5 hides obsolete removals and Lesson 6 shows them. [Ceren's case](tests/Ceren.txt) improves vertex 1 from 50 to 9 to 1. Its four selected edges sum to 26.

**Checks.** 13 CLI cases, recorder tests and six lessons in Chrome. [Related commit 276387b](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/276387b)

## 12. Allow free navigation

Prompt (exact text) — program şuan soruları yapmadan mesela stage5 e geçmiyor onu düzeltelim

**Implementation and review.** Opening Lesson 5 directly or using Continue leaves earlier answers untouched. In the browser test, visiting later lessons without answering leaves completion at zero. Choosing a vertex inside Lesson 5 still requires a minimum key.

**Checks.** Browser tests for direct access and scoring. [Related commit 7932ead](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/7932ead)

## 12a. Diagnose a blank page

Prompt (exact text) — peki şuan ben bunu normal googledan açtığımda sayfanın hepsi gözükmüyor boş gözüküyor index.html i açtım da

**Implementation and review.** Sude opened index.html directly. Chrome displayed an empty heading and navigation bar. The same page loaded six lessons over HTTP. A temporary help screen linked to the local server. The next entry records the offline solution.

**Checks.** Chrome showed an empty lesson title from file and six lessons over HTTP.

## 13. Open index.html offline after discussing a local bundle

Prompt (exact text) — tamam öyle yapalım

**Implementation and review.** The [build script](build.mjs) combines the source modules without minifying the displayed Prim function. The [browser test](tests/browser.js) copies only index.html, style.css and bundle.js into a temporary directory. It checks startup from a file URL and runs the six lessons both offline and over HTTP.

**Checks.** Chrome opened a three-file copy and passed all six lessons in both modes. [Related commit 7932ead](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/7932ead)

## 14. Continue submission preparation

Prompt (exact text) — tamam

**Implementation and review.** Codex proposed three stronger and three weaker prompts for review, then checked that the report included 13 saved outputs and six screenshots. The [learner form](docs/learner-testing.md) is a blank protocol. Its presence does not establish that learner testing took place.

**Checks.** Chrome tests and PDF checks. [Related commit 8d7d328](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/8d7d328)

## 15. Separate responsibilities in README

Prompt excerpt — Opening excerpt: “readme de hoca ceren ve sudenin görevlerini ayrı ayrı yaz” followed by Ceren's README and “bu cerenin readmesi”

**Implementation and review.** Sude requested separate responsibility lists. The [README](README.md) links each contribution to code, tests or documentation. The attached reference was [Ceren's earlier README](https://github.com/SudeAkat/Ceng_383_PrimProject/blob/c2319dd/README.md). Its preview commands were replaced with commands for the integrated project.

**Checks.** Checked all 18 README links. [Related commit 0511b73](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/0511b73)

## 16. Make Sude's log easy to find

Prompt (exact text) — cerenin yaptığı şeyleri tuttuğu bi log.md dosyası var benim de olması gerekiyor

**Implementation and review.** The original record moved from docs/log.md to Sude-prompt-log.md. The [team index](docs/log.md) links both members' records. Existing prompt numbers were retained so that references in the report remain valid.

**Checks.** Checked links and preserved the original entry numbers. [Related commit 0511b73](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/0511b73)

## 17. Separate Lesson 5 completion from correctness

Prompt (exact text) — şimdi ben uygulamayı açtım ama stage5 de soruyu cevaplıyoruz ama tik atmıyor illa doğru yapınca geçiyor

**Implementation and review.** Sude observed that an incorrect answer earned no tick. The UI recorded the first score but originally counted only correct answers toward completion. The regression test submits two incorrect answers in Lesson 5, checks the tick and zero score, then retries correctly and verifies that the original score stays zero.

**Checks.** Browser check for two incorrect answers and a retry. [Related commit 0511b73](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/0511b73)

## 18. Count skips and list them in results

Prompt (exact text) — bu sefer de soruyu skip edince de geçmiyor yaptın saymıyor onu mesela en sonda skip ettiklerim gibi göremez miyim

**Implementation and review.** A temporary completion counter could reset when a lesson reopened. The quiz now uses the stored first responses across visits. An explicit skip stores null and earns zero points. The browser test skips a question, leaves and reopens the lesson, then completes the other question. The final screen shows ten skipped items and 9/100 for one correct first answer. A perfect run hides the skipped list.

**Checks.** Browser tests for returning to a lesson and reviewing skips. [Related commit 0511b73](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/0511b73)

## 19. Share the integrated changes with Ceren

Prompt (exact text) — gite at hepsini ceren de ulaşabilsin

**Implementation and checks.** Codex first incorporated Ceren's updated log in b9f9a7a. Chrome passed the offline startup and both six-lesson runs. After the push, the local and remote integration branches both pointed to [0511b73](https://github.com/SudeAkat/Ceng_383_PrimProject/commit/0511b73). Sude later requested a check of Ceren's copy. The local and remote file hashes matched.

## 20. Expand Sude's record

Prompt (exact text) — benimkileri de güncelle

**Context and action.** Following the comparison with Ceren's updated log, Codex reorganised Sude's record by task, preserved the earlier numbering and added links to the relevant code, tests and commits.

## AI mistakes and corrections

### AI mistake 1 — incomplete event coverage in the test

Codex started collecting T1 events after advancing to the second choice.
The original assertion in tests/lesson.mjs failed with 5 !== 6 because root had already passed.
Codex rewound the lesson to root before collecting and checked the exact set of six event names.
Running node tests/lesson.mjs then printed "Lesson tests passed". See the session for the original failure.

### AI mistake 2 — root highlighting

On T1 the original add frame showed lines 30–33 for vertex 0, including the weight update.
Its parent edge is null, so execution skips that update. Codex shortened the range for
component roots and added a test that checks the highlighted source for every T1 addition.

### AI mistake 3 — tie replay

After choosing 3 on T7 and going Back, Codex observed “1 !== 3” in the new regression test.
The recorder had stored the heap's default vertex even when replaying a learner choice.
It now stores the chosen vertex when available. The test goes back, verifies 3, picks 2
instead and finishes at weight 3. Both fixes passed node tests/lesson.mjs.

### AI mistake 4 — missing ignore rule for the course handout

Sude ran `git status` and noticed `project_requirements.pdf` under untracked files.
The initial .gitignore generated by Codex covered only the generated T9 and T10 inputs.
After Sude flagged the omission, Codex added `/project_requirements.pdf` to ignore only
the handout at the repository root. Codex verified that the handout was ignored and
that Git still tracked `docs/report.pdf`.
