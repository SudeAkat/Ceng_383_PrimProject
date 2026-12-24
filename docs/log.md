# Prompt log

| # | Date | Member | Tool and model | Goal | Exact prompt | AI output | Member decision and reason | Checks | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-24 | Sude | OpenAI Codex GPT-6 | Start algorithm tasks from PDF | [P1](#p1) | Core, CLI, tests, playback, Stage 6, documentation | Pending Sude's review | Codex ran both suites. Human checks pending | Full chat export or link pending |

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
Record two more actual mistakes as they occur. Both members need their own prompt entries and session evidence.
