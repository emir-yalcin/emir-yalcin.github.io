Oku('temel-matematik', String.raw`
@@ 11 1
% İki kişi işi altı günde bitiriyorsa üç kişi dört günde bitirir. Orantının iki yüzü.
# Doğru orantı
İki niceliğin **oranı** sabitse doğru orantılıdırlar: $y = ax$. Grafik orijinden geçen doğrudur.
? 3 kg domates 90 TL ise 5 kg kaç TL? ;; $a = 90/3 = 30$ ;; $y = 30 \cdot 5 = 150$ TL
~ grafik dogrusal
# Ters orantı
**Çarpımları** sabitse ters orantılıdırlar: $y = \frac{b}{x}$. Biri iki katına çıkınca öteki yarıya iner. Grafik eksenlere yaklaşır ama değmez.
? 60 km/h ile 4 saatte gidilen yol 80 km/h ile kaç saatte gidilir? ;; Yol sabit: $60 \cdot 4 = 240$ ;; $240/80 = 3$ saat
~ grafik rasyonel
# Hangisi?
| Doğru orantı | Ters orantı |
| Miktar ve ücret (birim fiyat sabit) | Hız ve süre (yol sabit) |
| Harita ve gerçek uzunluk | İşçi ve gün (iş sabit) |
! "Biri artınca öteki de artıyor" doğru orantı için yetmez. Boy yaşla artar ama oranları sabit değildir.
= Doğru orantı :: Oranları sabit iki nicelik arasındaki ilişki.
= Ters orantı :: Çarpımları sabit iki nicelik arasındaki ilişki.
= Orantı sabiti :: Orantılı niceliklerin değişmeyen oranı ya da çarpımı.
* x ile y ters orantılı; x = 4 iken y = 15. x = 6 iken y? | 10 | 22,5 | 17 | 12 :: 60/6.
* 1/25 000 ölçekli haritada 6 cm kaç km'dir? | 1,5 | 15 | 0,15 | 6 :: 150 000 cm.
* Hangisinin grafiği orijinden geçen doğrudur? | Birim fiyatı sabit ürünün tutarı | Hız ve süre | İşçi ve gün | Taksi ücreti (açılışlı) :: y = ax.
* 8 musluk havuzu 3 saatte doldurursa 6 musluk? | 4 saat | 2,25 saat | 5 saat | 6 saat :: 24/6.
@@ 11 2
% Yerdeki karodan binanın cephesine, dört kenarlı bir dünya.
# Dörtgenler
~ dortgen
İç açıları toplamı 360°. Alanlar: paralelkenar $a \cdot h$, yamuk $\frac{(a+c)h}{2}$, köşegenleri dik olanlar $\frac{e \cdot f}{2}$.
? 5 m × 4 m odanın tabanına 50 cm kenarlı kare karo kaç tane gider? ;; Alan 20 m². ;; Karo 0,25 m². ;; 80 karo
# Çokgenler
İç açılar toplamı $(n-2) \cdot 180°$, dış açılar toplamı 360°. Düzgün üçgen, kare ve altıgen düzlemi boşluksuz kaplar, çünkü iç açıları 360'ı böler.
> Beşgenle kaplama olmaz: 108°, 360°'yi tam bölmez.
= Yamuk :: En az bir kenar çifti paralel olan dörtgen.
= Düzgün çokgen :: Kenarları ve açıları eş çokgen.
= Kaplama :: Düzlemin boşluksuz ve üst üste binmeden örtülmesi.
* Düzgün altıgenin bir iç açısı? | 120° | 108° | 60° | 135° :: 720/6.
* Tabanı 12, yüksekliği 5 olan paralelkenarın alanı? | 60 | 30 | 34 | 17 :: a · h.
* Hangi düzgün çokgen tek başına düzlemi kaplamaz? | Beşgen | Kare | Üçgen | Altıgen :: 108°.
* 3 açısı 80°, 90°, 110° olan dörtgenin dördüncü açısı? | 80° | 90° | 100° | 70° :: 360 − 280.
@@ 11 3
% Uyku süresi ile not ortalaması ilişkili mi? Noktaları koy, bak.
# Serpme diyagramı
İki sayısal değişken aynı kişiden toplanır, her kişi bir nokta olur. Yön, güç ve aykırı değere bakılır.
~ korelasyon
# Yorumlamak
Noktalar sol alttan sağ üste gidiyorsa **pozitif**, tersi **negatif** ilişki; dağınıksa zayıf. Ortadan geçen bir çizgiyle tahmin yapılabilir, ama verinin dışına uzatmak risklidir.
! İlişki neden-sonuç değildir. Şemsiye satışı ile trafik kazası birlikte artıyorsa ikisinin de nedeni yağmurdur.
= Serpme diyagramı :: İki sayısal değişkeni noktalarla gösteren grafik.
= Pozitif ilişki :: Bir değişken artarken ötekinin de artma eğilimi.
= Aykırı değer :: Genel eğilimden uzak kalan veri.
* Fiyat artınca satış düşüyorsa ilişki? | Negatif | Pozitif | Yok | Sabit :: Ters yönlü.
* Hangisi serpme diyagramı için uygundur? | Boy ve kilo | Kan grubu ve şehir | Göz rengi | Doğum yeri :: İki sayısal değişken gerekir.
* Dondurma satışı ve boğulma birlikte artıyor. En iyi yorum? | Sıcak hava ikisini de artırıyor | Dondurma boğuyor | Rastlantı imkânsız | Veri hatalı :: Üçüncü değişken.
@@ 12 1
% Her ay kenara 500 lira: aritmetik. Her yıl %20 zam: geometrik.
# Diziler
Kurala göre sıralanan sayılar. $a_n$ n'inci terimdir.
~ dizi
| | Aritmetik | Geometrik |
| Kural | Sabit fark | Sabit oran |
| Terim | $a_1 + (n-1)d$ | $a_1 \cdot r^{n-1}$ |
? İlk ay 200 TL, her ay 50 TL fazla biriktiren biri 12. ay kaç TL koyar? ;; $200 + 11 \cdot 50$ ;; 750 TL
? 10 000 TL yılda %30 artarsa 3 yıl sonra? ;; $10000 \cdot 1,3^3$ ;; $10000 \cdot 2,197 = 21 970$ TL
! %30 zam üç yılda %90 etmez; her yıl büyümüş miktarın üstüne eklenir.
= Aritmetik dizi :: Ardışık terimleri arasındaki fark sabit dizi.
= Geometrik dizi :: Ardışık terimlerinin oranı sabit dizi.
= Bileşik artış :: Artışın her adımda yeni miktar üzerinden hesaplanması.
* 7, 11, 15, … dizisinin 10. terimi? | 43 | 47 | 40 | 39 :: 7 + 36.
* 3, 6, 12, … dizisinin 6. terimi? | 96 | 48 | 18 | 192 :: 3 · 32.
* Fiyatı 100 TL olan ürün iki kez %10 zamlanırsa? | 121 TL | 120 TL | 110 TL | 122 TL :: 100 · 1,1².
@@ 12 2
% Bisiklet tekerleği bir turda ne kadar yol alır?
# Çember ve daire
$$ Ç = 2\pi r \quad A = \pi r^2 $$
Merkez açı gördüğü yaya eşit, çevre açı yarısıdır. Teğet yarıçapa diktir.
~ cember
? Yarıçapı 35 cm olan tekerlek 100 turda kaç metre gider? (π ≈ 22/7) ;; Çevre $2 \cdot \frac{22}{7} \cdot 35 = 220$ cm ;; 100 tur: 220 m
# Daire dilimi
$$ Alan = \frac{\alpha}{360} \pi r^2 $$
= Yarıçap :: Merkezin çembere uzaklığı.
= Merkez açı :: Köşesi merkezde olan açı.
= Daire dilimi :: İki yarıçap ve bir yay arasındaki bölge.
* Yarıçapı 10 olan dairenin alanı? (π = 3,14) | 314 | 62,8 | 31,4 | 628 :: πr².
* 90°'lik dilim dairenin kaçta kaçıdır? | 1/4 | 1/3 | 1/2 | 1/9 :: 90/360.
* Yarıçap 2 katına çıkarsa alan? | 4 katına çıkar | 2 katına çıkar | Değişmez | 8 katına çıkar :: r².
@@ 12 3
% İyi bir soru, kötü bir veriyi bile faydalı kılmaz. İkisi de iyi olmalı.
# Araştırma tasarlamak
- **Soru:** ölçülebilir ve değişken içeren.
- **Veri planı:** kimden, kaç kişiden, nasıl? Rastgele seçim yanlılığı azaltır.
- **Analiz:** ortalama, ortanca, standart sapma, uygun grafik.
- **Yorum:** soruya dön, sınırlılıkları yaz.
~ dagilim
| Veri | Grafik |
| Kategorik | Sütun, daire |
| Tek sayısal | Histogram, kutu |
| İki sayısal | Serpme |
| Zamana bağlı | Çizgi |
! "En sevdiğin renk"in ortalaması alınmaz. Önce veri türüne bak.
= Örneklem :: Evreni temsil etmek üzere seçilen grup.
= Yanlılık :: Sonucu sistemli biçimde saptıran hata.
= Ortanca :: Sıralı verinin ortasındaki değer.
* Son 12 ayın elektrik faturası en iyi hangi grafikle gösterilir? | Çizgi | Daire | Serpme | Kutu :: Zamana bağlı değişim.
* Okulun yemek memnuniyeti için en iyi örneklem? | Her sınıftan rastgele öğrenciler | Yalnız yakın arkadaşlar | Yemekhanedekiler | Öğretmenler :: Bütün öğrencileri temsil eder.
* 4, 5, 5, 6, 30 verisinde tipik değeri hangisi iyi anlatır? | Ortanca | Ortalama | Açıklık | En büyük değer :: 30 aykırıdır.
`);
