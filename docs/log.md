# Prompt log

| # | Date | Member | Tool and model | Goal | Exact prompt | AI output | Member decision and reason | Checks | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Start algorithm tasks from PDF | [P1](#p1) | Core, CLI, tests, playback, Stage 6, documentation | Pending Sude's review | Codex ran both suites. Human checks pending | Full chat export or link pending |
| 2 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Check progress | tamam şimdi eksik kalanlar neler ve yaptığın testlerin sonuçlarını göster | Test rerun and outstanding tasks | Review pending | T10 187.5 ms, both suites passed | Session export pending |
| 3 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Clarify scope | sunum ve demo videosu çekmicez | Updated work plan | Sude excluded presentation and demo | Compared with handout | Session export pending |
| 4 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Continue report and implementation | rapor hazırlicaz ama sunmicaz demo da yok şimdi kalanları yapalım | Report, quiz, playback fixes | Review pending | Codex ran T1 trace, T7 replay, both suites | Session export pending |

| 5 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Course comparison | Six course attachments, no additional prompt text | Checked quiz, clarified key, added lecture trace tests | Human review pending | T1 and T3 compared with Prim slides | Session export pending |

## P1

Bu PDF benim algoritma ödevim ceren ile birlikte yapıyoruz ben algoritma kısmını Ceren arayüz kısmını yapacak  JavaScript kullanacağız aşağıda benim görevlerim var PDF'i incele ve görevlerime göre bu ödevi yapmaya başlayalım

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

## AI mistake 1 — incomplete event coverage in the test

Codex started collecting T1 events after advancing to the second choice.
The original assertion in tests/lesson.mjs failed with 5 !== 6 because root had already passed.
Codex rewound the lesson to root before collecting and checked the exact set of six event names.
Running node tests/lesson.mjs then printed "Lesson tests passed". See the session for the original failure.

## AI mistake 2 — root highlighting

On T1 the original add frame showed lines 30–33 for vertex 0, including the weight update.
Its parent edge is null, so execution skips that update. Codex shortened the range for
component roots and added a test that checks the highlighted source for every T1 addition.

## AI mistake 3 — tie replay

After choosing 3 on T7 and going Back, Codex observed “1 !== 3” in the new regression test.
The recorder had stored the heap's default vertex even when replaying a learner choice.
It now stores the chosen vertex when available. The test goes back, verifies 3, picks 2
instead and finishes at weight 3. Both fixes passed node tests/lesson.mjs.
