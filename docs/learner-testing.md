# Campus Links kullanıcı testi

MST konusunu önceden bilmeyen iki kişiyle ayrı oturumlar yapın. İsim yerine A ve B kullanın. Her oturumda uygulamayı yeniden açın. Sonuç ekranını kaydetmeden sayfayı yenilemeyin.

1. Katılımcının kampüs örneğini takip ederek altı dersi sırayla denemesini isteyin. Takıldığı yerde önce ne düşündüğünü sorun. Yardım verdiyseniz kaydedin.
2. Beşinci derste A'dan başlayıp **Pick vertices** seçeneğini kullanmasını isteyin. İlk seçiminin gerekçesini ve yanlış bir seçimden sonra geri bildirimi nasıl kullandığını not edin.
3. Altıncı derste E için 7 ve 2 maliyetli kayıtların neden birlikte göründüğünü ve eski kayıt çıkınca ne olacağını sorun.
4. Sonuç ekranında ilk denemede doğru ve atlanan soru sayılarını kaydedin. Dört ek alıştırma puana dahil değildir.

## Katılımcı sonuçları

| Gözlem | A | B |
|---|---|---|
| Önceden Prim veya MST bilgisi | Yok | Yok |
| İlk denemede doğru | 8/11 | 9/11 |
| Yanlış | 2 | 2 |
| Atlanan | 1 | 0 |
| Hesaplanan başarı yüzdesi | %72,73 | %81,82 |
| Uygulamanın yuvarlama kuralına göre puan | 73/100 | 82/100 |
| En zor aşama | 3 — Minimum kapsayan ağaç | 5 — Adım adım Prim |
| En faydalı özellik | Kendi ağacını kurma | Grafikteki renkler ve adım adım ilerleme |
| Yardıma ihtiyaç duyulan konu | En düşük maliyetli kenarları seçme | Key değerleri ile öncelik kuyruğu arasındaki ilişki |
| Öneri | Döngünün daha belirgin gösterilmesi | Minimum key değerine sahip düğümün daha anlaşılır vurgulanması |
| Önerilen uygulama | Döngüdeki kenarların kırmızı gösterilmesi | Sıradaki düğümün neden seçildiğinin açıklanması |

## Kayıt ve takip

İlk görseldeki katılımcı tablosu esas alındı. Süreler temsili olarak etiketlendiği için ölçüm olarak kullanılmadı. İkinci görsel örnek cevaplar içeriyor. Test tarihleri, verilen yardımın ayrıntıları ve katılımcıların birebir yanıtları doğrulanmadı.

A için kırmızı kesikli kenarlar ve uyarı uygulamada zaten mevcut. B için önerilen takip adımı, seçimden sonra kabul edilen kenarın maliyetini önceki en küçük sonlu dış key değeriyle ilişkilendirmek. Testlerden sonra hangi değişikliklerin yapıldığı ve katılımcılarla tekrar denenip denenmediği belirtilmedi.
