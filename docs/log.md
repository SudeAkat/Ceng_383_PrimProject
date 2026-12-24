# Prompt log
| # | Date | Member | Tool and model | Goal | Exact prompt | AI output | Member decision and reason | Checks | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Start algorithm tasks from PDF | [P1](#p1) | Core, CLI, tests, playback, Stage 6, documentation | Pending Sude's review | Codex ran both suites. Human checks pending | Full chat export or link pending |
| 2 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Check progress | tamam şimdi eksik kalanlar neler ve yaptığın testlerin sonuçlarını göster | Test rerun and outstanding tasks | Review pending | T10 187.5 ms, both suites passed | Session export pending |
| 3 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Clarify scope | sunum ve demo videosu çekmicez | Updated work plan | Sude excluded presentation and demo | Compared with handout | Session export pending |
| 4 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Continue report and implementation | rapor hazırlicaz ama sunmicaz demo da yok şimdi kalanları yapalım | Report, quiz, playback fixes | Review pending | Codex ran T1 trace, T7 replay, both suites | Session export pending |
| 5 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Course comparison | Six course attachments, no additional prompt text | Checked quiz, clarified key, added lecture trace tests | Human review pending | T1 and T3 compared with Prim slides | Session export pending |
| 6 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Investigate an untracked PDF | git status yaptığımda project_requirements.pdf untracked görünüyor gitignore dosyasında bir eksiklik var sanırım kontrol eder misin | Added /project_requirements.pdf to .gitignore | Sude spotted the untracked file while running git status and flagged the missing rule | Codex confirmed the file was untracked before the fix and ignored afterwards | Session export pending |
| 7 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Document and verify the fix | Bu hatayı benim git status ile fark ettiğimi prompt loga ekle düzeltmeyi kontrol et commit ve push yap. | Recorded Sude's finding and checked the rule | Sude requested verification before committing | git check-ignore, git status and git ls-files | Session export pending |
| 8 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Preserve performance measurements | Testlerin çalışma süreleri terminalde görünüyor ama results.txt dosyasına kaydedilmiyor özellikle T10 performansını kanıtlamak için süreleri de kaydetmemiz gerekmiyor mu | Reused the timed terminal line in results.txt | Sude noticed missing timings in the saved evidence | Compared all 12 lines with terminal output and checked the standalone CLI | Session export pending |
| 9 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Prevent skipped choices | lesson.mjs de kullanıcı doğru düğümü seçmeden next yapabiliyor mu burda bi eksiklik var gibi geldi bana bi kontrol eder misin otomatik mod bozulmasın ama | Added a learner mode guard while keeping automatic playback as default | Sude identified a potential bypass | Reproduced on T1 and tested both modes | Session export pending |
| 10 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Verify before publishing | şimdi bütün testleri tekrar çalıştır bi sorun yoksa raporu da güncelle commit ve push yap | Updated report and timed results | Sude requested a full test run before commit | 12 CLI cases and lesson suite passed | Session export pending |
| 11 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Integrate the two branches | yapmaya başla bi | Connected the campus interface to core.mjs and lesson.mjs and combined tests | Sude requested integration after Ceren completed the interface | 13 CLI cases, recorder tests and six lessons in Chrome | Session export pending |
| 12 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Allow free navigation | program şuan soruları yapmadan mesela stage5 e geçmiyor onu düzeltelim | Enabled direct lesson selection and Continue without answering | Sude requested access to stage 5 before completing quizzes | Browser tests for direct access and scoring | Session export pending |

| 13 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Open index.html offline after discussing a local bundle | tamam öyle yapalım | Generated bundle.js from the three source modules and kept HTTP mode | Sude chose double-click startup without hosting | Chrome opened a three-file copy and passed all six lessons in both modes | Session export pending |

| 14 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Continue submission preparation | tamam | Published the offline changes on integration and drafted a comparison of six prompts | Team review pending | Chrome tests and PDF checks | Session export pending |

See [Ceren's prompt log](../Ceren-prompt-log.md) for the interface sessions.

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

## AI mistake 4 — missing ignore rule for the course handout

Sude ran `git status` and noticed `project_requirements.pdf` under untracked files.
The initial .gitignore generated by Codex covered only the generated T9 and T10 inputs.
After Sude flagged the omission, Codex added `/project_requirements.pdf` to ignore only
the handout at the repository root. Codex verified that the handout was ignored and
that Git still tracked `docs/report.pdf`.
