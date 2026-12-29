Oku('matematik', String.raw`
@@ 9 1
% Aynı sayının ondalık, üslü ve köklü yüzleri var. Doğru yüzü seçmek işlemin yarısıdır.
# Üslü gösterim
Bir sayının kendisiyle tekrar tekrar çarpımını kısaca $a^n$ ile yazarız: $a$ taban, $n$ üs. Kuralların hepsi "kaç tane çarpan var?" sorusunun cevabıdır.
$$ a^m \cdot a^n = a^{m+n} \quad \frac{a^m}{a^n} = a^{m-n} \quad (a^m)^n = a^{m \cdot n} $$
- $a^0 = 1$ (a ≠ 0), çünkü $\frac{a^3}{a^3} = 1$ ve kurala göre $a^{3-3}$ olmalı.
- $a^{-n} = \frac{1}{a^n}$: eksi üs sayıyı negatif yapmaz, ters çevirir.
- $(a \cdot b)^n = a^n \cdot b^n$
Çok büyük ve çok küçük sayılar **bilimsel gösterimle** yazılır: $a \cdot 10^n$, burada $1 ≤ |a| < 10$. Dünya'nın kütlesi yaklaşık $5,97 \cdot 10^{24}$ kg'dır.
! $-3^2$ ile $(-3)^2$ farklıdır. İlkinde üs yalnız 3'e aittir, sonuç −9; ikincisinde sonuç 9'dur.
? $\frac{2^5 \cdot 4^3}{8^2}$ işleminin sonucu kaçtır? ;; Bütün tabanları 2 yap: $4^3 = 2^6$, $8^2 = 2^6$. ;; $\frac{2^5 \cdot 2^6}{2^6} = 2^{5+6-6}$ ;; Sonuç $2^5 = 32$.
# Köklü gösterim
Kök, üs almanın tersidir ve aslında kesirli üstür:
$$ \sqrt[n]{a^m} = a^{\frac{m}{n}} $$
Karekökte $\sqrt{a^2} = |a|$ olduğunu unutma; $\sqrt{(-5)^2} = 5$'tir.
- Çarpma ve bölmede kök dereceleri aynıysa içler birleşir: $\sqrt{a} \cdot \sqrt{b} = \sqrt{ab}$.
- Toplama ve çıkarma yalnız aynı köklüler arasında yapılır: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$.
- Paydadaki kökten kurtulmak için **eşlenikle** genişletilir: $\frac{1}{\sqrt{3}-1} = \frac{\sqrt{3}+1}{2}$.
! $\sqrt{9+16}$, $\sqrt{9}+\sqrt{16}$ değildir: ilki 5, ikincisi 7.
? $\sqrt{48} - \sqrt{27} + \sqrt{12}$ kaçtır? ;; Kökün dışına çıkan tam kareleri ayır: $\sqrt{48} = 4\sqrt{3}$, $\sqrt{27} = 3\sqrt{3}$, $\sqrt{12} = 2\sqrt{3}$. ;; $4\sqrt{3} - 3\sqrt{3} + 2\sqrt{3} = 3\sqrt{3}$
# Aralıklar ve küme işlemleri
Gerçek sayı aralıkları sayı doğrusunun parçalarıdır. Köşeli parantez ucu içine alır, normal parantez almaz.
| Aralık | Eşitsizlik | Uçlar |
| $[2, 5]$ | 2 ≤ x ≤ 5 | ikisi de dahil |
| $(2, 5]$ | 2 < x ≤ 5 | yalnız 5 dahil |
| $(-\infty, 3)$ | x < 3 | 3 dahil değil |
Aralıklar birer küme olduğu için birleşim (∪), kesişim (∩), fark (\) ve tümleme burada da çalışır. $A = [-1, 4)$ ve $B = (2, 6]$ ise $A \cap B = (2, 4)$, $A \cup B = [-1, 6]$, $A \setminus B = [-1, 2]$.
**Mutlak değer** sıfıra uzaklıktır. $|x - a| ≤ r$, "x'in a'ya uzaklığı en çok r" demektir ve $[a-r, a+r]$ aralığını verir.
> Hava durumundaki "sıcaklık 12 ile 18 derece arasında" bir aralıktır. $|T - 15| ≤ 3$ diye de yazabilirsin.
# Sayı kümeleri ve işlem özellikleri
$ℕ \subset ℤ \subset ℚ \subset ℝ$. Bir kümede yapılan işlemin sonucu yine o kümedeyse küme o işleme göre **kapalıdır**. Doğal sayılar çıkarmaya göre kapalı değildir: 3 − 5 doğal sayı olmaz.
İki rasyonel sayının arasında her zaman başka bir rasyonel sayı vardır (yoğunluk). Rasyonel yazılamayan $\sqrt{2}$, $\pi$ gibi sayılar irrasyoneldir.
Bir genellemeyi **çürütmek** için tek bir ters örnek yeter; **ispatlamak** içinse bütün durumları kapsayan bir akıl yürütme gerekir. "İki irrasyonel sayının toplamı irrasyoneldir" yanlıştır: $\sqrt{2} + (-\sqrt{2}) = 0$.
# Özdeşlikler
Gerçek sayıların dağılma özelliği cebirsel ifadelerde de geçerlidir. Bu yüzden şu eşitlikler her x için doğrudur:
$$ (a+b)^2 = a^2 + 2ab + b^2 $$
$$ a^2 - b^2 = (a-b)(a+b) $$
$$ a^3 + b^3 = (a+b)(a^2 - ab + b^2) $$
? $103 \cdot 97$ çarpımını kâğıt kullanmadan bul. ;; $103 = 100+3$, $97 = 100-3$. ;; İki kare farkı: $100^2 - 3^2$ ;; $10000 - 9 = 9991$
= Bilimsel gösterim :: Bir sayının $a \cdot 10^n$ biçiminde, $1 ≤ |a| < 10$ olacak şekilde yazılması.
= Mutlak değer :: Bir sayının sayı doğrusunda sıfıra uzaklığı.
= Kapalılık :: Bir kümenin elemanlarıyla yapılan işlemin sonucunun yine kümede kalması.
= Eşlenik :: Çarpıldığında kökü yok eden ifade; $\sqrt{a}-b$ için $\sqrt{a}+b$.
= Özdeşlik :: Değişkenin her değeri için doğru olan eşitlik.
* $\frac{3^7 \cdot 9}{27^2}$ işleminin sonucu kaçtır? | 27 | 9 | 81 | 3 :: $3^{7+2-6} = 3^3 = 27$.
* $\sqrt{75} - \sqrt{12}$ işleminin sonucu kaçtır? | $3\sqrt{3}$ | $\sqrt{63}$ | $7\sqrt{3}$ | $2\sqrt{3}$ :: $5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$.
* 0,00042 sayısının bilimsel gösterimi hangisidir? | $4,2 \cdot 10^{-4}$ | $42 \cdot 10^{-5}$ | $4,2 \cdot 10^{4}$ | $0,42 \cdot 10^{-3}$ :: Katsayı 1 ile 10 arasında olmalı; virgül dört basamak sağa gider.
* $|x - 3| < 2$ eşitsizliğinin çözüm kümesi hangisidir? | $(1, 5)$ | $[1, 5]$ | $(-5, 1)$ | $(-1, 5)$ :: 3'e uzaklığı 2'den küçük sayılar 1 ile 5 arasındadır, uçlar dahil değildir.
* Hangi küme bölme işlemine göre kapalıdır? | Sıfırdan farklı rasyonel sayılar | Doğal sayılar | Tam sayılar | Pozitif tam sayılar :: Sıfırdan farklı iki rasyonel sayının bölümü yine sıfırdan farklı rasyoneldir.
* $a - b = 4$ ve $a^2 - b^2 = 40$ ise $a + b$ kaçtır? | 10 | 36 | 44 | 8 :: $(a-b)(a+b) = 40$, $4(a+b) = 40$.
@@ 9 2
% Bir şey değişince ona bağlı başka bir şey de değişir. Fonksiyon, bu bağın adıdır.
# Doğrusal fonksiyon
Taksimetre 40 TL ile açılıp kilometre başına 30 TL yazıyorsa ücret $f(x) = 30x + 40$ olur. $f(x) = ax + b$ biçimindeki fonksiyonlara **doğrusal fonksiyon** denir; hepsi $f(x) = x$ **referans fonksiyonundan** germe, yansıtma ve öteleme ile elde edilir.
- $a$ (**eğim**): x bir birim artınca y'nin ne kadar değiştiği.
- $b$: grafiğin y eksenini kestiği yer (başlangıç değeri).
$$ a = \frac{y_2 - y_1}{x_2 - x_1} $$
~ grafik dogrusal
# Nitel özellikler
Bir fonksiyonu tanımak için hep aynı sorular sorulur:
| Özellik | $f(x) = ax + b$ için |
| Tanım ve görüntü kümesi | ℝ (a ≠ 0) |
| Sıfırı | $x = -\frac{b}{a}$ |
| Artan / azalan | a > 0 ise artan, a < 0 ise azalan |
| İşareti | Sıfırının bir yanında pozitif, öbür yanında negatif |
| Bire bir | a ≠ 0 ise evet |
| Maksimum, minimum | ℝ üzerinde yok; kapalı aralıkta uçlarda |
# Mutlak değer fonksiyonu
$f(x) = |x|$, sıfırın solunda $-x$, sağında $x$ gibi davranan **parçalı** bir fonksiyondur; grafiği V şeklindedir.
$$ f(x) = a|x - r| + k $$
Köşe noktası $(r, k)$'dir. a > 0 ise kollar yukarı bakar ve en küçük değer k olur; a < 0 ise kollar aşağı bakar ve en büyük değer k olur.
~ grafik mutlak
! $|x - 3|$ grafiği sola değil **sağa** 3 birim kayar. Köşe, içi sıfır yapan x değerindedir.
# Denklem ve eşitsizlikler
$f(x) = g(x)$ denkleminin çözümü, iki grafiğin kesiştiği noktanın x değeridir. $f(x) > g(x)$ ise f'nin grafiğinin üstte kaldığı bölgedir.
? A firması aylık 200 TL sabit ücret ve GB başına 10 TL, B firması sabit ücretsiz GB başına 18 TL istiyor. Kaç GB'tan sonra A daha ucuzdur? ;; $A(x) = 10x + 200$, $B(x) = 18x$. ;; $10x + 200 < 18x$ ;; $200 < 8x$, yani $x > 25$. 25 GB'tan fazla kullanan için A daha ucuz.
? $|2x - 1| = 7$ denklemini çöz. ;; İçerisi 7 ya da −7 olabilir. ;; $2x - 1 = 7$ ise $x = 4$; $2x - 1 = -7$ ise $x = -3$.
= Bağımlı değişken :: Değeri diğerine göre belirlenen değişken; genellikle y.
= Eğim :: Doğrunun dikliği; y'deki değişimin x'teki değişime oranı.
= Fonksiyonun sıfırı :: $f(x) = 0$ yapan x değeri; grafiğin x eksenini kestiği yer.
= Parçalı gösterim :: Tanım kümesinin farklı bölümlerinde farklı kuralla verilen fonksiyon yazımı.
= Referans fonksiyon :: Bir fonksiyon ailesinin en yalın üyesi; diğerleri ondan türetilir.
* (1, 3) ve (4, 12) noktalarından geçen doğrunun eğimi kaçtır? | 3 | 1/3 | 9 | 4 :: (12 − 3)/(4 − 1) = 3.
* $f(x) = -2x + 8$ fonksiyonunun sıfırı kaçtır? | 4 | 8 | −4 | −2 :: −2x + 8 = 0 ise x = 4.
* $f(x) = |x + 2| - 5$ fonksiyonunun en küçük değeri kaçtır? | −5 | −2 | 2 | 0 :: Mutlak değerin en küçüğü 0'dır; x = −2'de değer −5 olur.
* $|x - 4| ≤ 3$ eşitsizliğini sağlayan kaç tam sayı vardır? | 7 | 6 | 3 | 5 :: 1 ≤ x ≤ 7, yani 7 tam sayı.
* $f(x) = ax + b$ azalan bir fonksiyon ve y eksenini pozitif tarafta kesiyorsa hangisi doğrudur? | a < 0, b > 0 | a > 0, b > 0 | a < 0, b < 0 | a > 0, b < 0 :: Azalan ise eğim negatif; b y eksenini kestiği değerdir.
* 60 litrelik depo dakikada 4 litre boşalıyor. Kalan su hangi fonksiyondur? | $60 - 4t$ | $4t - 60$ | $60t - 4$ | $64t$ :: Başlangıç 60, değişim dakikada −4.
@@ 9 3
% Üç çubukla her zaman üçgen kurulmaz. Kenarlarla açıların birbirine söz geçirdiği yer burası.
# Üçgende açılar
Bir köşeden karşı kenara paralel çizersen iç açıların bir doğru açı oluşturduğunu görürsün:
- İç açıların toplamı **180°**, dış açıların toplamı **360°**.
- Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.
~ ucgen
# Açı-kenar ilişkisi
Büyük açının karşısında uzun kenar bulunur. $m(A) > m(B)$ ise $a > b$'dir; tersi de doğrudur. Dik ve geniş açılı üçgende en uzun kenar bu açının karşısındadır.
# Üçgen eşitsizliği
İki nokta arasındaki en kısa yol doğru parçasıdır. Bu yüzden iki kenarın toplamı üçüncüden büyük olmalı:
$$ |b - c| < a < b + c $$
? İki kenarı 5 cm ve 8 cm olan üçgenin üçüncü kenarı kaç farklı tam sayı değeri alır? ;; $|8 - 5| < a < 8 + 5$, yani $3 < a < 13$. ;; a = 4, 5, …, 12. ;; 12 − 4 + 1 = 9 değer.
! Uzunlukları 3, 4 ve 7 olan çubuklar üçgen oluşturmaz: 3 + 4 = 7, eşitlik yetmez.
> Köşedeki bakkala kaldırımdan dolanarak değil çimden çapraz gitmek istemenin nedeni üçgen eşitsizliği.
# Üçgen ne zaman belirlidir?
Üç kenar (KKK), iki kenar ile aradaki açı (KAK) ya da iki açı ile bir kenar (AKA) bir üçgeni tek türlü belirler. Üç açı ise yalnızca şekli belirler, boyutu değil.
Öklid geometrisi birkaç **aksiyomdan** (ispatsız kabul) yola çıkar, kalan her şeyi ispatlar.
= Dış açı :: Üçgenin bir kenarı ile komşu kenarın uzantısı arasındaki açı.
= Üçgen eşitsizliği :: Bir kenarın, diğer ikisinin toplamından küçük, farkından büyük olması.
= Aksiyom :: Doğruluğu ispatsız kabul edilen temel önerme.
= İkizkenar üçgen :: İki kenarı ve bu kenarların karşısındaki açıları eşit olan üçgen.
* İki iç açısı 50° ve 65° olan üçgenin en uzun kenarı hangi açının karşısındadır? | Üçüncü açı ile 65°'lik açının karşısındaki kenarlar eşit ve en uzundur | 50° | Yalnız 65° | Bilinemez :: Üçüncü açı 65°'dir; üçgen ikizkenardır.
* Kenarları 6 ve 10 olan bir üçgenin üçüncü kenarı hangisi olamaz? | 4 | 5 | 9 | 15 :: 4 < a < 16 olmalı; 4 sınırda kalır.
* Bir üçgenin dış açısı 120°, komşu olmayan iç açılardan biri 45° ise öteki kaçtır? | 75° | 60° | 15° | 135° :: 120° − 45° = 75°.
* m(A) = 80°, m(B) = 40° olan ABC üçgeninde kenar sıralaması hangisidir? | a > c > b | c > a > b | a > b > c | b > c > a :: C = 60°. Büyük açı karşısında büyük kenar.
* Aşağıdakilerden hangisi üçgeni tek türlü belirlemez? | Üç açısının verilmesi | Üç kenarının verilmesi | İki kenar ve aradaki açı | İki açı ve bir kenar :: Aynı açılı sonsuz sayıda benzer üçgen vardır.
@@ 9 4
% Fotoğrafı büyütünce yüzün değişmez. Geometride bunun adı benzerlik.
# Geometrik dönüşümler
- **Öteleme:** her nokta aynı yönde aynı miktarda kayar.
- **Yansıma:** bir doğruya göre ayna görüntüsü. x eksenine göre $(x, y) \to (x, -y)$.
- **Dönme:** bir nokta etrafında belli açıyla döndürme. Orijin etrafında 90° (saat yönünün tersi): $(x, y) \to (-y, x)$.
Üçü de uzunluk ve açıyı korur; bu yüzden sonuç ilk şekle **eştir**.
~ motiftasarla
# Eşlik ve benzerlik koşulları
Eşlik (≅) için KKK, KAK, AKA yeterlidir. Benzerlik (~) için oranlar devreye girer:
| Koşul | Ne istenir? |
| AA | İki açının eş olması |
| KAK | İki kenar oranı eşit, aradaki açı eş |
| KKK | Üç kenar oranı eşit |
Benzerlik oranı $k$ ise çevreler oranı $k$, alanlar oranı $k^2$'dir. Eşlik, oranı 1 olan benzerliktir.
# Tales teoremi
Paralel doğrular, onları kesen doğrular üzerinde orantılı parçalar ayırır. Üçgenin bir kenarına paralel çizilen doğru da küçük, benzer bir üçgen oluşturur:
$$ \frac{|AD|}{|AB|} = \frac{|AE|}{|AC|} = \frac{|DE|}{|BC|} $$
? 1,6 m boyundaki Ada'nın gölgesi 2 m iken ağacın gölgesi 15 m. Ağaç kaç metredir? ;; Güneş ışınları paralel, iki üçgen AA'dan benzer. ;; $\frac{1,6}{2} = \frac{h}{15}$ ;; $h = 12$ m
# Pisagor ve Öklid
Dik üçgende hipotenüse indirilen yükseklik, üçgeni birbirine ve bütüne benzer iki parçaya böler. Benzerlikten bütün bağıntılar çıkar:
$$ a^2 = b^2 + c^2 $$
$$ h^2 = p \cdot k \quad b^2 = k \cdot a \quad c^2 = p \cdot a $$
Burada $a$ hipotenüs, $h$ yükseklik, $p$ ile $k$ yüksekliğin hipotenüste ayırdığı parçalardır.
- Sık çıkan dik üçgenler: 3-4-5, 5-12-13, 8-15-17, 7-24-25.
! Öklid bağıntıları yalnız dik üçgende ve yükseklik **hipotenüse** indirildiğinde kullanılır.
= Benzerlik oranı :: Benzer şekillerde karşılıklı kenarların oranı.
= Tales teoremi :: Paralel doğruların kesenler üzerinde orantılı parçalar ayırması.
= Pisagor teoremi :: Dik üçgende dik kenarların kareleri toplamının hipotenüsün karesine eşitliği.
= Öklid teoremi :: Dik üçgende hipotenüse ait yükseklikle ilgili $h^2 = p \cdot k$ bağıntısı.
* Benzerlik oranı 2/3 olan iki üçgenin alanları oranı kaçtır? | 4/9 | 2/3 | 8/27 | 4/3 :: Alanlar oranı oranın karesidir.
* Dik kenarları 9 ve 12 olan üçgenin hipotenüsü kaçtır? | 15 | 21 | 13 | 17 :: 3-4-5'in 3 katı.
* A(3, −2) noktasının x eksenine göre yansıması hangisidir? | (3, 2) | (−3, −2) | (−3, 2) | (2, 3) :: Yalnız y'nin işareti değişir.
* Hipotenüse inen yükseklik hipotenüsü 4 ve 9 birimlik parçalara ayırıyor. Yükseklik kaçtır? | 6 | 6,5 | 13 | 36 :: $h^2 = 4 \cdot 9 = 36$.
* Hangisi iki üçgenin benzer olması için yeterli değildir? | Birer açılarının eş olması | İkişer açılarının eş olması | Üç kenarın orantılı olması | İki kenarın orantılı, aradaki açının eş olması :: Tek açı şekli belirlemez.
@@ 9 5
% Tarif, yol tarifi, bilgisayar programı: hepsi aynı şey. Sırası belli, sonu olan adımlar.
# Algoritma nedir?
**Algoritma**, bir problemi çözen sonlu ve açık adımlar dizisidir. Sözde kodla ya da akış şemasıyla gösterilir.
- Oval: başla ve bitir. Paralelkenar: veri girişi. Dikdörtgen: işlem. Eşkenar dörtgen: karar.
| Adım | Sayı çift mi? |
| 1 | Sayıyı al: n |
| 2 | n'yi 2'ye böl, kalanı bul: r |
| 3 | r = 0 ise "çift" yaz, değilse "tek" yaz |
| 4 | Bitir |
Döngü, aynı adımın koşul sağlandıkça tekrarlanmasıdır. Koşulu hiç bozulmayan döngü sonsuza gider.
# Çizgeler
Noktalar (**tepe**) ve onları birleştiren çizgiler (**ayrıt**) bir **çizge** oluşturur. Metro haritası, sosyal ağ, şehirler arası yol birer çizgedir. Bir çizgede kalemi kaldırmadan her ayrıttan bir kez geçebilmek için tek dereceli tepe sayısı 0 ya da 2 olmalıdır (Euler, Königsberg köprüleri).
# Mantık bağlaçları
Doğru ya da yanlış olduğu kesin söylenebilen ifadeye **önerme** denir. "7 asaldır" önermedir, "Bugün ne yapsak?" değildir.
~ mantik
- $p \Rightarrow q$ yalnızca p doğru, q yanlışken yanlıştır.
- De Morgan: $\lnot(p \land q) \equiv \lnot p \lor \lnot q$ ve $\lnot(p \lor q) \equiv \lnot p \land \lnot q$.
- Karşıt ters: $p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p$.
# Niceleyiciler
"Her" (∀) ve "bazı / en az bir" (∃). Değilleri birbirine dönüşür: "Her öğrenci geldi"nin değili "Hiç kimse gelmedi" değil, "**En az bir öğrenci gelmedi**"dir.
# Şifreleme
Şifreleme mesajı bir kuralla karıştıran, çözme ise kuralı tersine işleten algoritmadır.
~ sifre
= Algoritma :: Bir problemi çözmek için izlenen, sonlu sayıda açık adım.
= Önerme :: Doğru ya da yanlış kesin bir hüküm bildiren ifade.
= Çizge :: Tepeler ve onları birleştiren ayrıtlardan oluşan yapı.
= Niceleyici :: Bir önermenin kaç eleman için geçerli olduğunu bildiren "her" ve "bazı" sözleri.
= Sözde kod :: Programlama dili kuralı olmadan, günlük dile yakın yazılan algoritma.
* p doğru, q yanlış ise hangisi doğrudur? | $p \lor q$ | $p \land q$ | $p \Rightarrow q$ | $p \Leftrightarrow q$ :: "Veya" için birinin doğru olması yeter.
* "Bütün kuşlar uçar" önermesinin değili hangisidir? | En az bir kuş uçmaz | Hiçbir kuş uçmaz | Bazı kuşlar uçar | Bütün kuşlar yüzer :: ∀'nin değili ∃ ile kurulur.
* Akış şemasında karar adımı hangi şekille gösterilir? | Eşkenar dörtgen | Dikdörtgen | Oval | Paralelkenar :: Eşkenar dörtgenden evet ve hayır kolları çıkar.
* $x = 1$ ile başlayıp "x < 20 olduğu sürece x'i 3 ile çarp" adımı bittiğinde x kaçtır? | 27 | 9 | 18 | 81 :: 1, 3, 9, 27. 27 artık 20'den küçük değil.
* $p \Rightarrow q$ önermesine denk olan hangisidir? | $\lnot q \Rightarrow \lnot p$ | $q \Rightarrow p$ | $\lnot p \Rightarrow \lnot q$ | $p \land q$ :: Karşıt ters, özgün önermeye denktir.
@@ 9 6
% "Ortalama 70" tek başına pek bir şey söylemez. Dağılımın hikâyesini okumayı öğren.
# Soru sormakla başlar
İstatistiksel araştırma dört adımdır: **soru oluştur, veri topla, analiz et, yorumla**. İyi soru değişkenlik bekler: "Sınıfımızdakiler günde kaç dakika kitap okuyor?"
**Evren** hakkında bilgi edinmek istediğimiz bütün grup, **örneklem** ondan seçilen parçadır. Rastgele ve yeterince büyük örneklem evreni iyi temsil eder. Yalnız basketbol takımına bakıp okulun boy ortalamasını tahmin edemezsin.
# Merkez ölçüleri
- **Aritmetik ortalama:** toplam / veri sayısı. Aykırı değerlerden çok etkilenir.
- **Ortanca (medyan):** sıralı verinin ortası. Aykırı değere dirençlidir.
- **Tepe değer (mod):** en sık görülen değer.
~ dagilim
# Yayılım ölçüleri
- **Açıklık:** en büyük − en küçük.
- **Çeyrekler açıklığı:** Ü.Ç. − A.Ç. Ortadaki %50'nin genişliği.
- **Standart sapma:** verilerin ortalamadan tipik uzaklığı.
$$ s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n-1}} $$
? 2, 4, 4, 6, 9 verisinin standart sapması kaçtır? ;; Ortalama $\bar{x} = 25/5 = 5$. ;; Farkların kareleri: 9, 1, 1, 1, 16; toplam 28. ;; $s = \sqrt{28/4} = \sqrt{7} ≈ 2,65$
# Grafikler
**Histogram** sürekli veriyi aralıklara böler, sütunlar bitişiktir. **Kutu grafiği** en küçük, alt çeyrek, ortanca, üst çeyrek ve en büyük değeri gösterir; iki grubu karşılaştırmak için birebirdir.
! Kutu grafiğinde kısa bölme "az veri" değil "sıkışık veri" demektir. Her bölmede verinin yaklaşık %25'i vardır.
= Evren :: Araştırmada hakkında sonuç çıkarılmak istenen grubun tamamı.
= Örneklem :: Evrenden seçilen ve onu temsil etmesi beklenen alt grup.
= Çeyrekler açıklığı :: Üst çeyrek ile alt çeyreğin farkı.
= Standart sapma :: Verilerin ortalamadan ne kadar uzaklaştığını gösteren yayılım ölçüsü.
= Histogram :: Sürekli verilerin aralıklara göre sıklığını bitişik sütunlarla gösteren grafik.
* 3, 5, 7, 8, 100 verisi için merkezi en iyi hangisi temsil eder? | Ortanca | Aritmetik ortalama | Açıklık | Standart sapma :: 100 aykırı değerdir, ortalamayı yukarı çeker.
* 4, 6, 6, 8, 11 verisinin ortalaması ve ortancası sırasıyla kaçtır? | 7 ve 6 | 6 ve 7 | 7 ve 8 | 6 ve 6 :: Toplam 35, 35/5 = 7; ortadaki değer 6.
* Bütün verilere 5 eklenirse hangisi değişmez? | Standart sapma | Ortalama | Ortanca | Tepe değer :: Kaydırma yayılımı etkilemez.
* İki sınıfın ortalaması aynı, A'nın standart sapması daha küçükse ne söylenir? | A'nın notları birbirine daha yakındır | A daha başarılıdır | A'da daha çok öğrenci vardır | B'nin ortancası büyüktür :: Küçük sapma tutarlılık demektir.
* Kutu grafiğinde kutunun içinde verinin yüzde kaçı bulunur? | 50 | 25 | 75 | 100 :: Alt çeyrekten üst çeyreğe kadar olan kısım.
@@ 9 7
% Parayı on kez atınca yedi yazı gelebilir. On bin kez atınca neden neredeyse yarı yarıya olur?
# Deneysel olasılık
Bir deneyi yapıp sayarsın:
$$ P_{deneysel}(A) = \frac{A'nın gerçekleşme sayısı}{toplam deneme sayısı} $$
Deneme sayısı arttıkça bu oran belli bir değerin çevresinde durulur. Buna **büyük sayılar yasası** denir.
~ olasilik
# Teorik olasılık
Bütün çıktılar eş olasılıklıysa deneye gerek kalmaz:
$$ P(A) = \frac{istenen çıktı sayısı}{örnek uzayın eleman sayısı} $$
- $0 ≤ P(A) ≤ 1$; imkânsız olay 0, kesin olay 1.
- Bir olayın gerçekleşmeme olasılığı $P(A') = 1 - P(A)$.
# Ayrık ve ayrık olmayan olaylar
Aynı anda gerçekleşemeyen olaylar **ayrıktır**. Genel kural kesişimi bir kez çıkarır:
$$ P(A \cup B) = P(A) + P(B) - P(A \cap B) $$
? Bir zar atılıyor. Çift ya da 3'ten büyük gelme olasılığı kaçtır? ;; Çift: {2, 4, 6}. 3'ten büyük: {4, 5, 6}. ;; Ortak: {4, 6}. ;; $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3}$
! "Beş kez yazı geldi, artık tura gelmeli" yanlıştır. Paranın hafızası yok; her atışta olasılık yine 1/2.
= Örnek uzay :: Bir deneyin bütün olası çıktılarının kümesi.
= Olay :: Örnek uzayın bir alt kümesi.
= Ayrık olay :: Aynı anda gerçekleşmesi mümkün olmayan olaylar.
= Deneysel olasılık :: Gerçek denemelerden hesaplanan göreli sıklık.
* İki zar atıldığında örnek uzay kaç elemanlıdır? | 36 | 12 | 6 | 18 :: 6 · 6 = 36.
* İki zarın toplamının 7 gelme olasılığı kaçtır? | 1/6 | 1/12 | 7/36 | 1/7 :: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6/36.
* P(A) = 0,35 ise A'nın gerçekleşmeme olasılığı kaçtır? | 0,65 | 0,35 | 1,35 | 0,55 :: 1 − 0,35.
* Bir raptiye 200 atışta 124 kez sırtüstü düşüyor. Deneysel olasılık kaçtır? | 0,62 | 0,5 | 0,76 | 1,24 :: 124/200.
* Torbada 3 kırmızı, 5 mavi, 2 yeşil top var. Kırmızı ya da yeşil çekme olasılığı kaçtır? | 1/2 | 3/10 | 1/5 | 3/5 :: Ayrık olaylar: 3/10 + 2/10.
@@ 10 1
% Bir açıyı bilince bütün benzer dik üçgenlerin oranlarını bilirsin. Trigonometri bu kadar.
# Trigonometrik oranlar
Dik üçgende bir dar açı sabitse kenar oranları üçgen büyüse de değişmez:
$$ \sin A = \frac{karşı}{hipotenüs} \quad \cos A = \frac{komşu}{hipotenüs} \quad \tan A = \frac{karşı}{komşu} $$
| Açı | 30° | 45° | 60° |
| sin | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ |
| cos | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ |
| tan | $\frac{\sqrt{3}}{3}$ | 1 | $\sqrt{3}$ |
Toplamı 90° olan açılarda $\sin A = \cos B$. Pisagor'dan doğan temel özdeşlik:
$$ \sin^2 A + \cos^2 A = 1 \quad \tan A = \frac{\sin A}{\cos A} $$
# Birim çember
Yarıçapı 1 olan çemberde açının bitiş kolunun çemberi kestiği nokta $(\cos\theta, \sin\theta)$'dır. Böylece oranlar 90°'den büyük açılara da taşınır: $\sin 150° = \sin 30° = \frac{1}{2}$, $\cos 150° = -\frac{\sqrt{3}}{2}$.
~ birimcember
# Yardımcı elemanlar
| Eleman | Kesişim noktası | Özelliği |
| İç açıortay | İç teğet çemberin merkezi | Kenarlara eşit uzaklık |
| Kenarortay | Ağırlık merkezi | Köşeden 2/3, kenardan 1/3 |
| Kenar orta dikme | Çevrel çemberin merkezi | Köşelere eşit uzaklık |
| Yükseklik | Diklik merkezi | Karşı kenara dik |
İç açıortay teoremi: açıortay karşı kenarı komşu kenarlar oranında böler, $\frac{|BD|}{|DC|} = \frac{c}{b}$.
# Üçgenin alanı
$$ A = \frac{a \cdot h_a}{2} = \frac{1}{2} b \cdot c \cdot \sin A $$
Üç kenar biliniyorsa Heron: $A = \sqrt{u(u-a)(u-b)(u-c)}$, $u$ yarı çevre.
# Sinüs ve kosinüs teoremleri
$$ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R $$
$$ a^2 = b^2 + c^2 - 2bc \cos A $$
Karşılıklı kenar-açı çifti varsa sinüs; iki kenar ve aradaki açı ya da üç kenar varsa kosinüs teoremi. A = 90° olunca kosinüs teoremi Pisagor'a döner.
? b = 5, c = 8, A = 60° ise a kaçtır? ;; $a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2}$ ;; $a^2 = 89 - 40 = 49$ ;; $a = 7$
> Haritacılar gidemedikleri bir tepenin uzaklığını iki noktadan ölçtükleri açılarla sinüs teoreminden bulur.
= Birim çember :: Merkezi orijin, yarıçapı 1 olan çember.
= Ağırlık merkezi :: Kenarortayların kesiştiği nokta.
= Sinüs teoremi :: Kenarların karşı açıların sinüslerine oranının sabit olması.
= Kosinüs teoremi :: İki kenar ve aradaki açıdan üçüncü kenarı veren bağıntı.
= Yönlü açı :: Başlangıç ve bitiş kolu belli olan açı; saat yönünün tersi pozitiftir.
* sin A = 3/5 olan dar açı için tan A kaçtır? | 3/4 | 4/3 | 4/5 | 5/3 :: 3-4-5 üçgeni: karşı 3, komşu 4.
* cos 120° kaçtır? | −1/2 | 1/2 | $-\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{2}$ :: 2. bölgede kosinüs negatif; referans açı 60°.
* İki kenarı 6 ve 10, aradaki açı 30° olan üçgenin alanı kaçtır? | 15 | 30 | 60 | $15\sqrt{3}$ :: ½ · 6 · 10 · ½ = 15.
* Kenarortayı 12 cm olan köşenin ağırlık merkezine uzaklığı kaç cm'dir? | 8 | 4 | 6 | 9 :: Köşeden 2/3.
* a = 10, A = 30° ise çevrel çemberin yarıçapı kaçtır? | 10 | 20 | 5 | $10\sqrt{3}$ :: 2R = 10 / (1/2) = 20, R = 10.
* Kenarları 3, 5, 7 olan üçgenin en büyük açısı kaç derecedir? | 120 | 90 | 135 | 150 :: 49 = 9 + 25 − 30 cos A, cos A = −1/2.
@@ 10 2
% "Dondurma satışı artınca boğulmalar artıyor." İki şeyin birlikte değişmesi, birinin ötekine neden olduğunu göstermez.
# İki kategorik değişken
Cinsiyet, ulaşım türü, sevilen ders gibi değişkenler **kategoriktir**. İkisini aynı kişilerden toplarsan **iki yönlü tablo** kurabilirsin.
| | Spor yapıyor | Yapmıyor | Toplam |
| Kahvaltı ediyor | 48 | 32 | 80 |
| Etmiyor | 12 | 28 | 40 |
| Toplam | 60 | 60 | 120 |
# Göreli sıklıklar
- **Ortak göreli sıklık:** hücre / genel toplam. 48/120 = %40.
- **Marjinal:** satır ya da sütun toplamı / genel toplam. 80/120 ≈ %67.
- **Koşullu:** hücre / kendi satır ya da sütun toplamı. Kahvaltı edenlerin 48/80 = %60'ı, etmeyenlerin 12/40 = %30'u spor yapıyor.
Koşullu göreli sıklıklar birbirinden belirgin farklıysa değişkenler **ilişkilidir**. Kümeli sütun grafiği farkı göze gösterir.
! Grupların büyüklüğü farklıyken sayıları değil oranları karşılaştır.
# İlişki nedensellik değildir
Kahvaltı ile spor ilişkili çıktı; ama belki düzenli uyuyanlar ikisini de yapıyor. Üçüncü bir etken (**karıştırıcı değişken**) ilişkiyi yaratabilir. Neden-sonuç diyebilmek için kontrollü deney gerekir.
Hazır bir araştırma okurken sor: Kim, kimden, nasıl topladı? Kaç kişi? Oran mı sayı mı vermiş?
= Kategorik değişken :: Değerleri sayı değil grup adı olan değişken.
= İki yönlü tablo :: İki kategorik değişkenin sıklıklarını birlikte gösteren tablo.
= Koşullu göreli sıklık :: Belli bir grup içindeki oran.
= Karıştırıcı değişken :: İki değişkeni de etkileyip aralarında ilişki varmış gibi gösteren etken.
* Tablodaki verilere göre spor yapanların yüzde kaçı kahvaltı ediyor? (48 / 60) | 80 | 60 | 40 | 48 :: Koşul "spor yapanlar": 48/60 = %80.
* Hangisi kategorik değişkendir? | Kan grubu | Boy | Yaş | Sınav puanı :: Değerleri A, B, AB, 0 gibi gruplardır.
* İki değişkenin ilişkili olması neyi göstermez? | Birinin ötekine neden olduğunu | Birlikte değiştiklerini | Koşullu oranların farklı olduğunu | Tabloda desen olduğunu :: Nedensellik için deney gerekir.
* 200 kişinin 50'si hem kitap hem dizi seviyor. Ortak göreli sıklık kaçtır? | %25 | %50 | %40 | %100 :: 50/200.
@@ 10 3
% Her sayı asal ilmeklerden dokunur ve bu dokuma tektir.
# Asal çarpanlar ve bölenler
1'den büyük her doğal sayı, asal sayıların çarpımı olarak **tek türlü** yazılır (Aritmetiğin Temel Teoremi). $360 = 2^3 \cdot 3^2 \cdot 5$.
$A = a^x \cdot b^y \cdot c^z$ ise pozitif bölen sayısı:
$$ (x+1)(y+1)(z+1) $$
360 için $(3+1)(2+1)(1+1) = 24$. Her bölen, asalların kaç tanesini alacağını seçerek kurulur.
# EBOB ve EKOK
- **EBOB:** ortak asalların küçük kuvvetleri. Parçalara ayırma, eşit gruplama, en büyük kare döşeme.
- **EKOK:** bütün asalların büyük kuvvetleri. Birlikte tekrar etme, buluşma, en küçük bütün.
$$ EBOB(a, b) \cdot EKOK(a, b) = a \cdot b $$
~ ebob
? Biri 12, öteki 18 dakikada bir kalkan iki otobüs 09.00'da birlikte kalktı. Bir sonraki ne zaman? ;; Birlikte tekrar: EKOK. $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$. ;; EKOK $= 2^2 \cdot 3^2 = 36$. ;; Saat 09.36.
# Bölünebilme
$A = B \cdot C + K$ ve $0 ≤ K < B$. Kurallar sayıyı çözümlemekten çıkar: $abc = 100a + 10b + c = 99a + 9b + (a+b+c)$. İlk iki terim 9'a bölündüğü için kalan rakamlar toplamına bağlıdır.
| Bölen | Kural |
| 2, 5, 10 | Son rakam |
| 4 | Son iki basamak 4'ün katı |
| 8 | Son üç basamak 8'in katı |
| 3, 9 | Rakamlar toplamı 3'ün, 9'un katı |
| 11 | Sağdan sola + − + işaretli toplam 11'in katı |
| 6, 12, 15 | Aralarında asal çarpanlarına (2·3, 3·4, 3·5) bölünme |
! 12'ye bölünme için 2 ve 6'ya bakmak yetmez; çarpanlar aralarında asal olmalı: 3 ve 4.
= Asal sayı :: 1'den büyük, yalnız 1'e ve kendisine bölünen doğal sayı.
= Aralarında asal :: EBOB'ları 1 olan sayılar; kendileri asal olmayabilir (8 ve 15).
= EBOB :: Sayıların ortak bölenlerinin en büyüğü.
= EKOK :: Sayıların ortak katlarının en küçüğü.
* 72 sayısının kaç pozitif böleni vardır? | 12 | 6 | 10 | 8 :: $2^3 \cdot 3^2$: 4 · 3 = 12.
* EBOB(a, b) = 6 ve a · b = 540 ise EKOK kaçtır? | 90 | 60 | 54 | 180 :: 540 / 6.
* 3 basamaklı 5a2 sayısı 9'a bölünüyorsa a kaçtır? | 2 | 7 | 4 | 0 :: 5 + a + 2 = 9 ise a = 2.
* 48 cm ve 60 cm boyundaki iki çubuk eşit ve en uzun parçalara bölünüyor. Kaç parça olur? | 9 | 12 | 4 | 5 :: EBOB 12; 4 + 5 = 9 parça.
* 7'ye bölündüğünde 3 kalanını veren sayının 2 katı 7'ye bölünürse kalan kaçtır? | 6 | 3 | 5 | 0 :: 2 · 3 = 6.
@@ 10 4
% Fırlatılan topun izi, bahçenin alanı, hız ile süre. Her biri ayrı bir fonksiyon ailesi.
# Fonksiyon olma şartı
Tanım kümesindeki **her** elemanın **yalnız bir** görüntüsü olmalı. Grafikte düşey doğru testi: her düşey doğru grafiği en çok bir noktada keser.
- **Bire bir:** farklı girdiler farklı çıktılar. Yatay doğru en çok bir kez keser.
- **Örten:** değer kümesinde boşta eleman kalmaz.
- **Çift:** $f(-x) = f(x)$, y eksenine göre simetrik. **Tek:** $f(-x) = -f(x)$, orijine göre simetrik.
# Karesel fonksiyon
$$ f(x) = ax^2 + bx + c = a(x - r)^2 + k, \quad r = -\frac{b}{2a}, \; k = f(r) $$
Grafiği **parabol**, tepe noktası $(r, k)$, simetri ekseni $x = r$. a > 0 ise kollar yukarı.
~ grafik kare
Sıfırları diskriminant belirler: $\Delta = b^2 - 4ac$.
$$ x = \frac{-b \pm \sqrt{\Delta}}{2a} $$
| Δ > 0 | Δ = 0 | Δ < 0 |
| İki farklı gerçek kök | Çakışık kök (teğet) | Gerçek kök yok |
Kökler toplamı $-\frac{b}{a}$, çarpımı $\frac{c}{a}$'dır.
? 40 m tel ile bir kenarı duvara dayalı dikdörtgen bahçe çevrilecek. En büyük alan kaçtır? ;; Duvara dik kenar x ise öteki 40 − 2x. ;; $A(x) = x(40 - 2x) = -2x^2 + 40x$ ;; $r = \frac{-40}{-4} = 10$, $A(10) = 200$ m²
# Karekök ve rasyonel fonksiyonlar
$f(x) = \sqrt{x}$: tanım kümesi $[0, \infty)$, artan, bire bir. $f(x) = \frac{1}{x}$: x = 0'da tanımsız; eksenlere yaklaşır ama değmez, tek fonksiyondur.
~ grafik rasyonel
! Karekökün içini negatif, paydayı sıfır yapan değerleri tanım kümesinden çıkarmayı unutma.
# Ters fonksiyon
Bire bir ve örten fonksiyonun yaptığını geri alan fonksiyon $f^{-1}$'dir. Bulmak için $y = f(x)$'te x'i yalnız bırak, sonra adlarını değiştir. Grafikler $y = x$ doğrusuna göre simetriktir.
$f(x) = 2x - 3$ ise $f^{-1}(x) = \frac{x + 3}{2}$. $f(x) = x^2$, ancak $x ≥ 0$ gibi bir kısıtla tersinir ve tersi $\sqrt{x}$ olur.
# Denklem ve eşitsizlikler
Karesel eşitsizlikte önce kökleri bul, sonra işaret tablosu yap: a'nın işareti köklerin **dışında** korunur, arada değişir. $x^2 - 5x + 6 < 0$ için kökler 2 ve 3; çözüm $(2, 3)$.
= Parabol :: Karesel fonksiyonun grafiği.
= Diskriminant :: $b^2 - 4ac$; kök sayısını belirler.
= Örten fonksiyon :: Görüntü kümesi değer kümesine eşit olan fonksiyon.
= Ters fonksiyon :: f'nin çıktısını girdisine geri götüren fonksiyon.
= Tek fonksiyon :: $f(-x) = -f(x)$ koşulunu sağlayan, orijine göre simetrik fonksiyon.
* $f(x) = x^2 - 6x + 5$ parabolünün tepe noktası hangisidir? | (3, −4) | (−3, 4) | (6, 5) | (3, 5) :: r = 3, f(3) = 9 − 18 + 5 = −4.
* $x^2 - 4x + m = 0$ denkleminin çakışık kökü varsa m kaçtır? | 4 | 2 | 16 | −4 :: Δ = 16 − 4m = 0.
* $f(x) = 3x + 6$ ise $f^{-1}(12)$ kaçtır? | 2 | 42 | 6 | 4 :: 3x + 6 = 12, x = 2.
* $f(x) = \sqrt{x - 4}$ fonksiyonunun en geniş tanım kümesi nedir? | $[4, \infty)$ | $(4, \infty)$ | $(-\infty, 4]$ | ℝ :: x − 4 ≥ 0.
* Hangisi tek fonksiyondur? | $x^3$ | $x^2$ | $|x|$ | $x^2 + 1$ :: $(-x)^3 = -x^3$.
* $x^2 - x - 12 ≤ 0$ eşitsizliğinin çözüm kümesi hangisidir? | $[-3, 4]$ | $[-4, 3]$ | $(-\infty, -3] \cup [4, \infty)$ | $(-3, 4)$ :: Kökler −3 ve 4, arada negatif.
@@ 10 5
% Saymadan saymak: 10 kişiden 3 kişilik ekip kaç türlü kurulur?
# Toplama ve çarpma yolu
Seçenekler "**ya da**" ile ayrılıyorsa topla, "**ve**" ile art arda geliyorsa çarp. 3 gömlek, 4 pantolon: 3 · 4 = 12 kıyafet.
# Sıralama
Faktöriyel: $n! = n(n-1) \cdots 2 \cdot 1$ ve $0! = 1$. n nesneden r tanesini **sıraya dizmek**:
$$ P(n, r) = \frac{n!}{(n-r)!} $$
Aynı harfler varsa tekrarlara böl: KARAKAR sözcüğünün harfleri (2 K, 3 A, 2 R) $\frac{7!}{2! \cdot 3! \cdot 2!} = 210$ türlü sıralanır.
# Seçme
Sıranın önemi yoksa her grup $r!$ kez sayılmıştır, böleriz:
$$ C(n, r) = \frac{n!}{(n-r)! \cdot r!} $$
~ kombinasyon
- $C(n, r) = C(n, n-r)$: 10 kişiden 7'yi seçmek, 3'ünü dışarıda bırakmaktır.
? 5 kız ve 4 erkekten 2 kız, 1 erkek kaç türlü seçilir? ;; Kızlar: $C(5,2) = 10$. ;; Erkek: $C(4,1) = 4$. ;; "Ve" olduğu için çarp: 40.
! Başkan ve yardımcı seçmek sıralama, iki temsilci seçmek kombinasyondur. "Yer değiştirince farklı sonuç mu?" diye sor.
# İşlemlerin algoritmik yapısı
Cebirsel işlemler de algoritmadır. Fonksiyonda değer bulma: girdiyi al, kuralı sırayla uygula, çıktıyı ver. Kök bulma için **ikiye bölme**: işaret değiştiren aralığı ortadan böl, işaretin değiştiği yarıyı tut, yeterince daralınca dur.
= Faktöriyel :: 1'den n'ye kadar doğal sayıların çarpımı.
= Permütasyon :: Sıranın önemli olduğu düzenleme.
= Kombinasyon :: Sıranın önemsiz olduğu seçim.
= Çarpma yolu ile sayma :: Ardışık seçimlerde seçenek sayılarının çarpılması.
* 5 kişi yan yana kaç türlü oturur? | 120 | 25 | 60 | 24 :: 5!.
* 8 kişiden 2 kişi kaç türlü seçilir? | 28 | 56 | 16 | 64 :: 8 · 7 / 2.
* 1, 2, 3, 4, 5 rakamlarıyla rakamları farklı kaç üç basamaklı sayı yazılır? | 60 | 125 | 10 | 120 :: 5 · 4 · 3.
* $C(n, 2) = 15$ ise n kaçtır? | 6 | 5 | 7 | 10 :: n(n−1) = 30.
* 7 noktadan herhangi üçü doğrusal değilse kaç üçgen çizilir? | 35 | 21 | 210 | 42 :: C(7, 3) = 35.
@@ 10 6
% Geometriye koordinat verince şekiller denkleme, denklemler şekle dönüşür.
# Noktanın analitiği
$A(x_1, y_1)$ ve $B(x_2, y_2)$ için:
$$ |AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} $$
Orta nokta $\left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$. Uzaklık formülü Pisagor'un koordinatlı hâlidir. Üçgenin ağırlık merkezi köşe koordinatlarının ortalamasıdır.
# Doğrunun denklemi
Eğim, doğrunun x ekseniyle pozitif yönde yaptığı açının tanjantıdır: $m = \tan\alpha$.
$$ y - y_1 = m(x - x_1) $$
$ax + by + c = 0$ doğrusunda eğim $-\frac{a}{b}$'dir.
# İki doğrunun durumu
~ dogru
| Durum | Eğimler |
| Paralel | $m_1 = m_2$, sabitler farklı |
| Çakışık | Denklemler birbirinin katı |
| Dik | $m_1 \cdot m_2 = -1$ |
| Kesişen | $m_1 \ne m_2$ |
Noktanın doğruya uzaklığı:
$$ d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}} $$
? (2, 1) noktasının $3x + 4y - 20 = 0$ doğrusuna uzaklığı kaçtır? ;; Pay: $|6 + 4 - 20| = 10$. ;; Payda: $\sqrt{9 + 16} = 5$. ;; $d = 2$
! Düşey doğrunun (x = 3 gibi) eğimi tanımsızdır, sıfır değil. Eğimi sıfır olan yatay doğrudur.
= Eğim açısı :: Doğrunun x ekseniyle pozitif yönde yaptığı açı.
= Orta nokta :: Uçların koordinatlarının ortalaması olan nokta.
= Çakışık doğrular :: Bütün noktaları ortak olan doğrular.
* A(1, 2) ve B(4, 6) arası uzaklık kaçtır? | 5 | 7 | 25 | 3 :: 3 ve 4 farkları, 3-4-5.
* $2x - y + 3 = 0$ doğrusuna dik bir doğrunun eğimi kaçtır? | −1/2 | 2 | −2 | 1/2 :: Eğim 2, dik olanınki −1/2.
* Eğim açısı 135° olan doğrunun eğimi kaçtır? | −1 | 1 | $-\sqrt{3}$ | 0 :: tan 135° = −1.
* (0, 3) noktasından geçen ve eğimi 2 olan doğru hangisidir? | $y = 2x + 3$ | $y = 3x + 2$ | $y = 2x - 3$ | $y = 3x$ :: y ekseni kesimi 3.
* Orijinin $3x + 4y = 25$ doğrusuna uzaklığı kaçtır? | 5 | 25 | 7 | 3 :: 25/5.
@@ 10 7
% Yeni bir bilgi öğrenince olasılık değişir. Test sonucunu doğru okumak bu yüzden önemli.
# Koşullu olasılık
B'nin gerçekleştiği biliniyorsa örnek uzay B'ye daralır:
$$ P(A|B) = \frac{P(A \cap B)}{P(B)} $$
? İki zar atıldı ve toplamın 8 olduğu söylendi. Zarlardan birinin 5 gelme olasılığı? ;; Yeni örnek uzay: (2,6), (3,5), (4,4), (5,3), (6,2), beş çıktı. ;; 5 içerenler: (3,5), (5,3). ;; $\frac{2}{5}$
# Bağımlı ve bağımsız olaylar
Birinin gerçekleşmesi ötekinin olasılığını değiştirmiyorsa **bağımsızdır**: $P(A \cap B) = P(A) \cdot P(B)$. Topu geri koyarak çekmek bağımsız, geri koymadan çekmek bağımlıdır: $P(A \cap B) = P(A) \cdot P(B|A)$.
Ağaç diyagramında dal boyunca **çarp**, uçları **topla**.
# Bayes teoremi
Sonucu gördük, nedenin olasılığını arıyoruz:
$$ P(A|B) = \frac{P(B|A) \cdot P(A)}{P(B)} $$
~ bayes
! $P(A|B)$ ile $P(B|A)$ aynı şey değildir. "Hastaların %95'inde test pozitif" ile "pozitif çıkanların %95'i hasta" bambaşka iki cümledir.
= Koşullu olasılık :: Bir olayın, başka bir olayın gerçekleştiği bilgisi altındaki olasılığı.
= Bağımsız olay :: Gerçekleşmesi diğerinin olasılığını değiştirmeyen olay.
= Bayes teoremi :: Sonuç bilindiğinde nedenin olasılığını güncelleyen bağıntı.
* P(A∩B) = 0,12 ve P(B) = 0,4 ise P(A|B) kaçtır? | 0,3 | 0,48 | 0,052 | 0,28 :: 0,12 / 0,4.
* 4 kırmızı, 6 mavi toptan geri konmadan iki top çekiliyor. İkisinin de kırmızı olma olasılığı? | 2/15 | 4/25 | 1/5 | 3/10 :: 4/10 · 3/9 = 12/90.
* Para ve zar birlikte atılıyor. Tura ve 6 gelme olasılığı? | 1/12 | 1/8 | 2/3 | 1/6 :: Bağımsız: 1/2 · 1/6.
* A ve B bağımsız, P(A) = 0,5, P(B) = 0,4 ise P(A∪B) kaçtır? | 0,7 | 0,9 | 0,2 | 0,1 :: 0,5 + 0,4 − 0,2.
* Fabrikanın %60'ını üreten A makinesi %1, %40'ını üreten B makinesi %4 hatalı üretiyor. Hatalı ürünün B'den gelme olasılığı? | 8/11 | 3/11 | 2/5 | 4/5 :: 0,016 / (0,006 + 0,016) = 16/22.
@@ 11 1
% Noktalar bir buluta mı, bir çizgiye mi benziyor? İki nicel değişkenin dansını oku.
# Serpme diyagramı
Aynı kişiden iki sayı toplarsan (çalışma süresi ve puan) her kişi bir nokta olur. Bakılacak üç şey: **yön** (birlikte artıyor mu), **biçim** (doğrusal mı), **güç** (noktalar ne kadar toplu). Aykırı değerleri ayrıca incele.
~ korelasyon
# Bölgelere göre sayım oranı
Ortalamalardan geçen dikey ve yatay çizgi grafiği dört bölgeye ayırır. Sağ üst ve sol alttaki noktalar pozitif, sol üst ve sağ alttakiler negatif ilişkiye katkı verir. Basit bir ölçü:
$$ \frac{(I + III) - (II + IV)}{toplam nokta} $$
# Korelasyon katsayısı
$r$, doğrusal ilişkinin yönünü ve gücünü tek sayıyla verir: $-1 ≤ r ≤ 1$.
- $r ≈ 1$: güçlü pozitif. $r ≈ -1$: güçlü negatif. $r ≈ 0$: doğrusal ilişki zayıf.
- Birimsizdir; cm'yi m yapmak r'yi değiştirmez.
! r = 0 "ilişki yok" değil, "**doğrusal** ilişki yok" demektir. Parabol üzerindeki noktalar kusursuz ilişkili ama r'si 0 olabilir.
? 20 noktadan 9'u I., 7'si III., 2'si II., 2'si IV. bölgede. Oran kaçtır, ne söyler? ;; $\frac{16 - 4}{20} = 0,6$ ;; Pozitif ve orta-güçlü bir ilişki var.
# Hazır araştırmayı okumak
Eksen aralığı kırpılmış mı? Örneklem kimlerden oluşuyor? İlişki verinin dışına uzatılmış mı? Nedensellik iddiası varsa deney yapılmış mı?
= Serpme diyagramı :: İki nicel değişkenin değerlerini noktalarla gösteren grafik.
= Korelasyon katsayısı :: Doğrusal ilişkinin yön ve gücünü −1 ile 1 arasında veren sayı.
= Aykırı değer :: Genel desenden belirgin biçimde uzak veri.
* Hangi r değeri en güçlü doğrusal ilişkiyi gösterir? | −0,92 | 0,85 | 0,10 | −0,40 :: Güç, mutlak değere bakar.
* Araç hızlandıkça varış süresi kısalıyorsa r'nin işareti nedir? | Negatif | Pozitif | Sıfır | Belirsiz :: Biri artarken öteki azalıyor.
* Boy cm yerine metre ile yazılırsa boy-kilo korelasyonu nasıl değişir? | Değişmez | 100'e bölünür | 100 katına çıkar | İşareti değişir :: r birimsizdir.
* Ayakkabı numarası ile okuma hızı ilkokulda yüksek korelasyonlu çıkıyor. En iyi açıklama hangisidir? | İkisini de yaş etkiliyor | Büyük ayak okumayı hızlandırır | Okumak ayağı büyütür | Veri yanlıştır :: Yaş, karıştırıcı değişkendir.
@@ 11 2
% Kare hem dikdörtgendir hem eşkenar dörtgen. Dörtgenler bir aile ağacıdır.
# Dörtgen ailesi
Her dörtgen bir köşegenle iki üçgene ayrılır; iç açılar toplamı **360°**'dir.
~ dortgen
| Dörtgen | Kenar ve açı | Köşegen | Alan |
| Yamuk | Bir çift kenar paralel | | $\frac{(a+c) \cdot h}{2}$ |
| Paralelkenar | Karşılıklı kenarlar paralel ve eş | Birbirini ortalar | $a \cdot h$ |
| Eşkenar dörtgen | Dört kenar eş | Dik keser, açıortaydır | $\frac{e \cdot f}{2}$ |
| Dikdörtgen | Dört açı 90° | Eş | $a \cdot b$ |
| Kare | Hepsi | Eş ve dik | $a^2$ |
| Deltoid | Ardışık kenar çiftleri eş | Dik keser | $\frac{e \cdot f}{2}$ |
# Aile ilişkileri
Kare, dikdörtgen ve eşkenar dörtgenin bütün özelliklerini taşır; ikisi de paralelkenardır. Bu yüzden paralelkenar için ispatladığın her şey üçünde de geçerlidir. Tersi doğru değildir.
- Yamukta orta taban $\frac{a+c}{2}$ uzunluğundadır.
- Herhangi bir dörtgenin kenar orta noktaları birleştirilince **paralelkenar** oluşur.
# Çokgenler
n kenarlı dışbükey çokgen, bir köşeden çizilen köşegenlerle n − 2 üçgene ayrılır:
$$ İç açılar toplamı = (n-2) \cdot 180° $$
$$ Köşegen sayısı = \frac{n(n-3)}{2} $$
Dış açılar toplamı her zaman **360°**. Düzgün çokgende bir dış açı $\frac{360°}{n}$.
? Bir iç açısı 144° olan düzgün çokgen kaç kenarlıdır? ;; Dış açı $180° - 144° = 36°$. ;; $n = 360 / 36 = 10$
> Arılar peteği altıgen yapar: düzlemi boşluksuz kaplayan düzgün çokgenler içinde aynı alan için en az çevreyi altıgen ister.
= Deltoid :: İki çift ardışık kenarı eş olan dörtgen.
= Dışbükey çokgen :: Bütün iç açıları 180°'den küçük çokgen.
= Düzgün çokgen :: Bütün kenarları ve açıları eş çokgen.
= Orta taban :: Yamukta yan kenarların orta noktalarını birleştiren doğru parçası.
* Köşegenleri 10 ve 24 olan eşkenar dörtgenin çevresi kaçtır? | 52 | 48 | 68 | 120 :: Yarımlar 5 ve 12, kenar 13; 4 · 13.
* Düzgün sekizgenin bir iç açısı kaç derecedir? | 135 | 120 | 144 | 108 :: 180 − 45.
* Tabanları 6 ve 14, yüksekliği 5 olan yamuğun alanı kaçtır? | 50 | 100 | 70 | 420 :: 20 · 5 / 2.
* Hangisi her zaman doğrudur? | Her kare eşkenar dörtgendir | Her dikdörtgen karedir | Her deltoid eşkenar dörtgendir | Her yamuk paralelkenardır :: Karenin dört kenarı eştir.
* Köşegen sayısı kenar sayısına eşit olan çokgen kaç kenarlıdır? | 5 | 4 | 6 | 7 :: n(n−3)/2 = n, n = 5.
@@ 11 3
% Gelgit, kalp atışı, mevsimler: kendini tekrar eden her şeyin dili trigonometrik fonksiyonlar.
# Radyan ve esas ölçü
Yarıçap uzunluğunda yayı gören merkez açı 1 **radyandır**. Tam tur $2\pi$, yani $180° = \pi$ radyan.
$$ \frac{D}{180} = \frac{R}{\pi} $$
Açıdan tam turları atınca kalan $[0°, 360°)$ aralığındaki değer **esas ölçüdür**: 1000° için 1000 − 720 = 280°; −70° için 290°.
~ birimcember
# Sinüs, kosinüs ve tanjant fonksiyonları
| | sin x | cos x | tan x |
| Tanım | ℝ | ℝ | $x \ne \frac{\pi}{2} + k\pi$ |
| Görüntü | [−1, 1] | [−1, 1] | ℝ |
| Periyot | $2\pi$ | $2\pi$ | $\pi$ |
| Simetri | Tek | Çift | Tek |
$$ y = a \sin(bx + c) + d $$
Genlik $|a|$, periyot $\frac{2\pi}{|b|}$, orta çizgi $y = d$. En büyük değer $|a| + d$, en küçük $-|a| + d$.
~ grafik sin
? $f(x) = 3\sin(2x) + 1$ fonksiyonunun periyodu ve en büyük değeri? ;; Periyot $\frac{2\pi}{2} = \pi$. ;; En büyük değer $3 + 1 = 4$.
# Trigonometrik denklemler
- $\sin x = \sin\alpha$: $x = \alpha + 2k\pi$ ya da $x = \pi - \alpha + 2k\pi$
- $\cos x = \cos\alpha$: $x = \pm\alpha + 2k\pi$
- $\tan x = \tan\alpha$: $x = \alpha + k\pi$
? $2\sin x = 1$ denkleminin $[0, 2\pi)$ aralığındaki çözümleri? ;; $\sin x = \frac{1}{2} = \sin\frac{\pi}{6}$ ;; $x = \frac{\pi}{6}$ ya da $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$
! Sinüs denkleminde ikinci çözüm ailesini ($\pi - \alpha$) unutmak en yaygın hatadır.
> Bir limandaki su derinliği $h(t) = 2\cos(\frac{\pi}{6} t) + 8$ gibi modellenebilir: 12 saatte bir tekrar eden, 6 ile 10 m arasında değişen gelgit.
= Radyan :: Yarıçap uzunluğundaki yayı gören merkez açının ölçüsü.
= Esas ölçü :: Açının tam turlardan arındırılmış, 0° ile 360° arasındaki değeri.
= Periyot :: Fonksiyonun kendini tekrar ettiği en küçük pozitif uzunluk.
= Genlik :: Orta çizgiden en büyük uzaklık.
* 150° kaç radyandır? | $\frac{5\pi}{6}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{3}$ :: 150/180 = 5/6.
* −400° açısının esas ölçüsü kaçtır? | 320° | 40° | 280° | 360° :: −400 + 720.
* $y = 4\cos(3x)$ fonksiyonunun periyodu kaçtır? | $\frac{2\pi}{3}$ | $3\pi$ | $6\pi$ | $\frac{\pi}{3}$ :: 2π/3.
* $f(x) = 5 - 2\sin x$ fonksiyonunun en büyük değeri kaçtır? | 7 | 5 | 3 | 10 :: sin x = −1 iken 5 + 2.
* $\cos x = -1$ denkleminin $[0, 2\pi)$ aralığındaki çözümü nedir? | $\pi$ | 0 | $\frac{\pi}{2}$ | $\frac{3\pi}{2}$ :: Birim çemberde (−1, 0).
@@ 11 4
% Bir haber her saat iki katı kişiye ulaşıyorsa bir günde bütün ülke duyar. Üstel büyüme budur.
# Üstel fonksiyon
$f(x) = a^x$, $a > 0$, $a \ne 1$. Tanım kümesi ℝ, görüntüsü $(0, \infty)$; y eksenini hep (0, 1)'de keser.
- $a > 1$ artan (büyüme), $0 < a < 1$ azalan (sönüm).
- x ekseni **yatay asimptottur**: grafik yaklaşır, değmez.
~ grafik ustel
Sürekli büyümede doğal taban $e ≈ 2,718$ çıkar. Miktar: $N(t) = N_0 \cdot a^t$.
# Logaritma
"2'nin kaçıncı kuvveti 8 eder?" sorusunun cevabı $\log_2 8 = 3$. Logaritma üstelin tersidir:
$$ y = \log_a x \Leftrightarrow a^y = x \quad (x > 0) $$
$$ \log_a(xy) = \log_a x + \log_a y \quad \log_a \frac{x}{y} = \log_a x - \log_a y $$
$$ \log_a x^n = n \log_a x \quad \log_a b = \frac{\log_c b}{\log_c a} $$
$\log x$ tabanı 10, $\ln x$ tabanı e'dir.
~ grafik log
! $\log(x + y)$, $\log x + \log y$ değildir. Toplamaya dönüşen çarpımdır.
# Denklem ve eşitsizlikler
Üstelde tabanları eşitle ya da iki yanın logaritmasını al. Logaritmada çözümden sonra **iç kısmın pozitif** olduğunu denetle. Taban 1'den küçükse eşitsizlik yön değiştirir.
? $\log_2(x - 1) + \log_2(x + 1) = 3$ ;; $\log_2(x^2 - 1) = 3$, yani $x^2 - 1 = 8$. ;; $x = \pm 3$ ;; x > 1 olmalı: $x = 3$.
> Deprem büyüklüğü, desibel ve pH logaritmik ölçeklerdir. Büyüklüğü 7 olan depremin yer hareketi genliği 6 olanın 10 katı, açığa çıkan enerjisi yaklaşık 32 katıdır.
= Üstel fonksiyon :: Değişkenin üste bulunduğu $a^x$ biçimindeki fonksiyon.
= Logaritma :: Bir sayıyı elde etmek için tabanın alması gereken kuvvet.
= e sayısı :: Yaklaşık 2,718; doğal logaritmanın tabanı.
= Asimptot :: Grafiğin sınırsız yaklaştığı doğru.
* $\log_3 81$ kaçtır? | 4 | 27 | 3 | 9 :: $3^4 = 81$.
* $2^{x+1} = 32$ ise x kaçtır? | 4 | 5 | 16 | 3 :: $32 = 2^5$.
* $\log 2 ≈ 0,30$ ise $\log 8$ yaklaşık kaçtır? | 0,90 | 2,40 | 0,60 | 1,20 :: 3 · 0,30.
* $f(x) = \log_5(x - 2)$ fonksiyonunun tanım kümesi? | $(2, \infty)$ | $[2, \infty)$ | ℝ | $(0, \infty)$ :: İç kısım pozitif olmalı.
* 1000 bakteri her saat iki katına çıkıyor. 5 saat sonra kaç olur? | 32 000 | 10 000 | 5 000 | 16 000 :: $1000 \cdot 2^5$.
* $\log_a 5 = 2$ ise a kaçtır? | $\sqrt{5}$ | 25 | 10 | 5/2 :: $a^2 = 5$.
@@ 11 5
% Önce indirim, sonra kupon mu? Fonksiyonları uç uca eklediğinde sıra önemlidir.
# Fonksiyonlarda dört işlem
İki fonksiyonun ortak tanım kümesinde değerleri toplanır, çıkarılır, çarpılır, bölünür: $(f + g)(x) = f(x) + g(x)$, $(f \cdot g)(x) = f(x) \cdot g(x)$. Bölmede $g(x) \ne 0$ koşulu eklenir.
Çift + çift çift; tek + tek tek; tek · tek çift; tek · çift tek olur.
# Bileşke
Bir fonksiyonun çıktısını ötekine vermek:
$$ (f \circ g)(x) = f(g(x)) $$
Önce **içteki** çalışır. Genellikle $f \circ g \ne g \circ f$.
? 1000 TL'lik üründe %20 indirim (f) ve 100 TL kupon (g) var. Hangi sıra daha kârlı? ;; $f(x) = 0,8x$, $g(x) = x - 100$. ;; Önce kupon: $f(g(1000)) = 0,8 \cdot 900 = 720$. ;; Önce indirim: $g(f(1000)) = 800 - 100 = 700$. Önce indirim daha kârlı.
- $f \circ f^{-1} = I$ (birim fonksiyon)
- $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$: çorap sonra ayakkabı giydiysen önce ayakkabıyı çıkarırsın.
! $(f \circ g)(x)$ çarpma değildir. f(x) = x + 1, g(x) = x² için bileşke x² + 1, çarpım x³ + x²'dir.
# Nitel özelliklerin takibi
İki artan fonksiyonun bileşkesi artandır; biri artan biri azalansa azalandır; iki azalanınki yine artandır. Bire bir fonksiyonların bileşkesi bire birdir.
= Bileşke fonksiyon :: Bir fonksiyonun çıktısını diğerinin girdisi yapan fonksiyon.
= Birim fonksiyon :: Her elemanı kendisine götüren I(x) = x.
* $f(x) = 2x + 1$, $g(x) = x^2$ ise $(f \circ g)(3)$ kaçtır? | 19 | 49 | 63 | 13 :: g(3) = 9, f(9) = 19.
* Aynı fonksiyonlarda $(g \circ f)(3)$ kaçtır? | 49 | 19 | 18 | 36 :: f(3) = 7, 7² = 49.
* İki tek fonksiyonun çarpımı nasıl bir fonksiyondur? | Çift | Tek | Ne tek ne çift | Sabit :: (−)(−) = +.
* $(f \circ g)(x) = 6x + 5$ ve $f(x) = 2x - 1$ ise $g(x)$ nedir? | $3x + 3$ | $3x + 2$ | $12x + 9$ | $4x + 6$ :: 2g(x) − 1 = 6x + 5.
@@ 12 1
% Kural olan yerde dizi vardır: maaş zammı, yankı, sarmal merdiven.
# Dizi kavramı
Tanım kümesi pozitif doğal sayılar olan fonksiyona **dizi** denir. $a_n$ genel terim, n sıra numarasıdır. Her terim bir öncekinden büyükse dizi **monoton artandır**.
Bazı diziler önceki terimlerle tanımlanır. Fibonacci: $a_1 = a_2 = 1$, $a_n = a_{n-1} + a_{n-2}$.
# Aritmetik dizi
Ardışık terimlerin **farkı** sabittir (d):
$$ a_n = a_1 + (n-1)d \quad S_n = \frac{n}{2}(a_1 + a_n) $$
Her terim, kendisine eşit uzaklıktakilerin ortalamasıdır: $a_5 = \frac{a_3 + a_7}{2}$.
# Geometrik dizi
Ardışık terimlerin **oranı** sabittir (r):
$$ a_n = a_1 \cdot r^{n-1} \quad S_n = a_1 \cdot \frac{1 - r^n}{1 - r} \; (r \ne 1) $$
Her terimin karesi eşit uzaklıktaki iki terimin çarpımıdır.
~ dizi
? Bir aritmetik dizide $a_3 = 11$, $a_7 = 27$ ise ilk 10 terimin toplamı? ;; $4d = 16$, $d = 4$; $a_1 = 11 - 8 = 3$. ;; $a_{10} = 3 + 36 = 39$ ;; $S_{10} = 5 \cdot (3 + 39) = 210$
! Üs $n$ değil $n - 1$'dir; ilk terimde henüz çarpma yapılmamıştır.
= Genel terim :: Dizinin n. terimini n cinsinden veren ifade.
= Ortak fark :: Aritmetik dizide ardışık terimler farkı.
= Ortak oran :: Geometrik dizide ardışık terimler oranı.
= Monoton dizi :: Hep artan ya da hep azalan dizi.
* $a_n = 3n - 2$ dizisinin 12. terimi kaçtır? | 34 | 36 | 38 | 10 :: 36 − 2.
* İlk terimi 5, ortak oranı 2 olan geometrik dizinin 5. terimi? | 80 | 160 | 13 | 40 :: 5 · 16.
* 1 + 2 + 3 + … + 100 toplamı kaçtır? | 5050 | 5000 | 10100 | 4950 :: 50 · 101.
* x − 2, x + 4, 3x aritmetik dizinin ardışık terimleriyse x kaçtır? | 5 | 4 | 6 | 3 :: 2(x + 4) = 4x − 2, x = 5.
* 2, 6, 18 dizisinde kaçıncı terim 486'dır? | 6 | 5 | 7 | 8 :: 2 · 3⁵ = 486.
@@ 12 2
% Doğru birinci, parabol ikinci dereceden. Aile burada bitmiyor.
# Polinom fonksiyonlar
$$ P(x) = a_n x^n + \ldots + a_1 x + a_0 $$
Üsler doğal sayı olmalı. $n$ derece, $a_n$ **başkatsayı**, $a_0$ sabit terim. $\sqrt{x}$ ya da $\frac{1}{x}$ içeren ifade polinom değildir.
- Sabit terim $P(0)$, katsayılar toplamı $P(1)$.
- $der(P \cdot Q) = der(P) + der(Q)$.
# Bölme ve kalan
$P(x) = B(x) \cdot Q(x) + K(x)$, kalanın derecesi bölenden küçüktür. **Kalan teoremi:** $P(x)$'in $x - a$ ile bölümünden kalan $P(a)$'dır. $P(a) = 0$ ise $x - a$ bir **çarpandır**.
? $P(x) = x^3 - 2x^2 + ax - 6$ polinomu $x - 3$ ile tam bölünüyorsa a? ;; $P(3) = 0$ ;; $27 - 18 + 3a - 6 = 0$ ;; $a = -1$
# Grafiğin davranışı
~ grafik kup
- Tek dereceli polinomun uçları zıt yönlere gider, en az bir gerçek kökü vardır. Çift dereceli polinomun uçları aynı yöne gider.
- Çarpanın kuvveti tekse grafik x eksenini **keser**, çiftse **teğet** geçip döner.
# Eşitsizlikler ve işaret tablosu
Her şeyi bir tarafa topla, çarpanlara ayır, kökleri sayı doğrusuna yaz. En sağdan başkatsayının işaretiyle başla; tek katlı kökte işaret değiştir, çift katlıda değiştirme. Rasyonel ifadede paydanın kökü çözüme alınmaz.
? $\frac{x - 2}{x + 1} ≤ 0$ ;; Kökler 2 (pay) ve −1 (payda). ;; İşaretler: +, −, +. Aradaki bölge negatif. ;; Çözüm $(-1, 2]$; −1 paydayı sıfırladığı için dışarıda.
= Derece :: Polinomdaki en büyük üs.
= Başkatsayı :: En büyük dereceli terimin katsayısı.
= Kalan teoremi :: P(x)'in x − a ile bölümünden kalanın P(a) olması.
= Çarpan :: Polinomu kalansız bölen ifade.
* $P(x) = 2x^3 - x + 5$ için katsayılar toplamı kaçtır? | 6 | 5 | 8 | 7 :: P(1) = 2 − 1 + 5.
* $P(x) = x^2 + 3x - 1$ polinomunun $x + 2$ ile bölümünden kalan? | −3 | 9 | 3 | −1 :: P(−2) = 4 − 6 − 1.
* Hangisi polinomdur? | $\sqrt{3}x^2 - 1$ | $\frac{2}{x} + 1$ | $\sqrt{x} + 2$ | $x^{-2}$ :: Katsayı köklü olabilir, değişken olamaz.
* $P(x) = (x-1)^2(x+3)$ grafiği x = 1'de ne yapar? | Eksene teğet olur | Ekseni keser | Tanımsızdır | Asimptot yapar :: Kuvvet çift.
* $(x-1)(x-4) > 0$ eşitsizliğinin çözümü? | $(-\infty, 1) \cup (4, \infty)$ | $(1, 4)$ | $[1, 4]$ | $(4, \infty)$ :: Köklerin dışı pozitif.
@@ 12 3
% Tekerlekten Dünya'ya, en simetrik şeklin sırları.
# Açılar
~ cember
- **Merkez açı** gördüğü yaya eşittir.
- **Çevre açı** ve **teğet-kiriş açı** gördüğü yayın yarısıdır. Çapı gören çevre açı 90°.
- İç açı: gördüğü iki yayın toplamının yarısı. Dış açı: farkının yarısı.
- Kirişler dörtgeninde karşılıklı açılar toplamı 180°.
# Kiriş ve teğet
- Merkezden kirişe inen dikme kirişi ortalar. Merkeze yakın kiriş daha uzundur.
- Teğet, değme noktasında yarıçapa diktir. Dıştaki noktadan çizilen iki teğet parçası eştir.
$$ |PT|^2 = |PA| \cdot |PB| \quad (teğet-kesen) $$
$$ |PA| \cdot |PB| = |PC| \cdot |PD| \quad (kesişen kirişler) $$
Teğetler dörtgeninde karşılıklı kenarların toplamları eşittir.
? Yarıçapı 13 olan çemberde merkeze 5 birim uzaktaki kiriş kaç birimdir? ;; Yarı kiriş, 5 ve 13 bir dik üçgen kurar. ;; $\sqrt{169 - 25} = 12$ ;; Kiriş 24 birim.
# Uzunluk ve alan
$$ Ç = 2\pi r \quad A = \pi r^2 $$
$$ yay = \frac{\alpha}{360} \cdot 2\pi r \quad dilim = \frac{\alpha}{360} \cdot \pi r^2 $$
> Bütün pizza dilimi soruları burada: 30 cm'lik tek pizza, 20 cm'lik iki pizzadan daha büyüktür (225π > 200π).
= Kiriş :: Çember üzerindeki iki noktayı birleştiren doğru parçası.
= Teğet :: Çembere tek noktada değen doğru.
= Çevre açı :: Köşesi çember üzerinde, kolları kiriş olan açı.
= Kirişler dörtgeni :: Köşeleri aynı çember üzerinde olan dörtgen.
* 80°'lik yayı gören çevre açı kaç derecedir? | 40 | 80 | 160 | 20 :: Yarısı.
* Yarıçapı 6 olan dairede 60°'lik dilimin alanı? | $6\pi$ | $12\pi$ | $36\pi$ | $2\pi$ :: 36π / 6.
* P noktasından çizilen teğet 6, kesenin çembere yakın parçası 4 ise uzak noktaya uzaklık kaçtır? | 9 | 5 | 12 | 24 :: 36 = 4 · 9.
* Kirişler dörtgeninde bir açı 70° ise karşısındaki kaçtır? | 110 | 70 | 90 | 290 :: Toplam 180°.
* Teğet ile değme noktasındaki yarıçap arasındaki açı kaçtır? | 90° | 45° | 180° | Yarıçapa bağlı :: Her zaman dik.
@@ 12 4
% Aynı taban, aynı yükseklik: külah üç kez dolarsa silindir dolar.
# Prizma ve silindir
Taban alanı boyunca "yükselen" cisimlerin hacmi taban alanı çarpı yüksekliktir.
$$ V = T_a \cdot h \quad Yanal alan = Ç_{taban} \cdot h $$
Dikdörtgenler prizmasında cisim köşegeni $\sqrt{a^2 + b^2 + c^2}$, küpte $a\sqrt{3}$. Silindir: $V = \pi r^2 h$, yüzey $2\pi r(r + h)$.
~ cisim
# Piramit ve koni
$$ V = \frac{1}{3} T_a \cdot h $$
Kare piramitte yan yüz yüksekliği, cisim yüksekliği ve taban kenarının yarısı bir dik üçgen kurar. Konide **ana doğru** $l = \sqrt{r^2 + h^2}$; yanal alan $\pi r l$. Koni açılınca bir daire dilimi olur:
$$ \frac{r}{l} = \frac{\alpha}{360°} $$
# Küre
$$ V = \frac{4}{3}\pi r^3 \quad A = 4\pi r^2 $$
Arşimet, kürenin kendisini saran silindirin hacminin tam üçte ikisi olduğunu bulmuş ve bunu mezar taşına işletmek istemişti.
? Yarıçapı 3, yüksekliği 4 olan koninin yüzey alanı? ;; $l = \sqrt{9 + 16} = 5$ ;; Yanal $\pi \cdot 3 \cdot 5 = 15\pi$, taban $9\pi$ ;; Toplam $24\pi$
! Boyutlar 2 katına çıkarsa alan 4, hacim **8** katına çıkar.
= Ana doğru :: Koninin tepesini taban çemberine birleştiren doğru parçası.
= Cisim köşegeni :: Prizmada aynı yüzde olmayan iki köşeyi birleştiren köşegen.
= Yan yüz yüksekliği :: Piramidin yan yüzündeki üçgenin yüksekliği.
* Taban yarıçapı 3, yüksekliği 7 olan silindirin hacmi? | $63\pi$ | $21\pi$ | $42\pi$ | $147\pi$ :: 9 · 7.
* Taban kenarı 6, yüksekliği 4 olan kare piramidin hacmi? | 48 | 144 | 72 | 96 :: 36 · 4 / 3.
* Yüzey alanı $36\pi$ olan kürenin hacmi? | $36\pi$ | $27\pi$ | $108\pi$ | $12\pi$ :: r = 3; 4/3 · 27π.
* Ayrıtı 2 olan küpün cisim köşegeni? | $2\sqrt{3}$ | $2\sqrt{2}$ | 6 | 4 :: a√3.
* Yarıçapı iki katına çıkan balonun hacmi kaç katına çıkar? | 8 | 2 | 4 | 6 :: 2³.
@@ 12 5
% Bir noktaya varmadan, oraya giderken ne olduğunu sormak: limit.
# Limit
x, a'ya **yaklaşırken** f(x) bir L sayısına yaklaşıyorsa $\lim_{x \to a} f(x) = L$. f(a)'nın ne olduğu, hatta var olup olmadığı önemsizdir.
$$ \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L $$
Sağdan ve soldan limit farklıysa limit yoktur.
~ limit
# Belirsizlikler
Yerine yazınca $\frac{0}{0}$ çıkıyorsa işin bitmedi: çarpanlara ayır, sadeleştir ya da eşlenikle çarp.
? $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$ ;; Yerine yazınca 0/0. ;; $\frac{(x-3)(x+3)}{x-3} = x + 3$ ;; Limit 6.
? $\lim_{x \to 0} \frac{\sqrt{x+4} - 2}{x}$ ;; Eşlenikle çarp: pay $x + 4 - 4 = x$ olur. ;; $\frac{1}{\sqrt{x+4} + 2}$ ;; Limit $\frac{1}{4}$.
Sonsuzda $\frac{\infty}{\infty}$ için en büyük dereceli terimlere bak: $\lim_{x \to \infty} \frac{3x^2 + 1}{2x^2 - x} = \frac{3}{2}$. Pay derecesi küçükse 0, büyükse $\pm\infty$.
**Düşey asimptot** paydayı sıfırlayıp sonsuza götüren x'te, **yatay asimptot** sonsuzdaki limitte bulunur.
# Süreklilik
f, a'da sürekliyse üç şey aynı anda doğrudur: f(a) tanımlı, limit var, limit = f(a). Grafik kalem kaldırmadan çizilir. Polinomlar her yerde süreklidir.
! Limitin olması süreklilik için yetmez; noktada delik olabilir.
= Limit :: Girdi bir değere yaklaşırken fonksiyonun yaklaştığı değer.
= Belirsizlik :: 0/0, ∞/∞ gibi sonucu doğrudan söylenemeyen durum.
= Süreklilik :: Bir noktada limitin fonksiyon değerine eşit olması.
= Asimptot :: Grafiğin sınırsız yaklaştığı doğru.
* $\lim_{x \to 2} (x^2 + 3x)$ kaçtır? | 10 | 7 | 6 | 12 :: Polinom sürekli; 4 + 6.
* $\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$ kaçtır? | 2 | 0 | 1 | Yok :: x + 1 → 2.
* $\lim_{x \to \infty} \frac{5x - 1}{x^2 + 2}$ kaçtır? | 0 | 5 | ∞ | −1/2 :: Payda daha hızlı büyür.
* $f(x) = 2x$ (x < 1), $f(x) = x + a$ (x ≥ 1) fonksiyonu sürekliyse a kaçtır? | 1 | 2 | 0 | −1 :: 2 = 1 + a.
* $f(x) = \frac{1}{x - 4}$ için düşey asimptot hangisidir? | x = 4 | y = 4 | x = −4 | y = 0 :: Paydanın sıfırı.
@@ 12 6
% Hız göstergesi bir türev makinesidir: tam o andaki değişim oranını söyler.
# Ortalamadan anlığa
[a, a + h] aralığında ortalama değişim oranı kesenin eğimidir. h sıfıra gidince kesen teğete döner:
$$ f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h} $$
~ turev
# Türev alma kuralları
| Fonksiyon | Türevi |
| $c$ (sabit) | 0 |
| $x^n$ | $n x^{n-1}$ |
| $c \cdot f$ | $c \cdot f'$ |
| $f + g$ | $f' + g'$ |
| $f \cdot g$ | $f'g + fg'$ |
| $\frac{f}{g}$ | $\frac{f'g - fg'}{g^2}$ |
| $f(g(x))$ | $f'(g(x)) \cdot g'(x)$ |
? $f(x) = (3x^2 + 1)^4$ ise $f'(x)$? ;; Zincir kuralı: dış $u^4$, iç $3x^2 + 1$. ;; $4(3x^2+1)^3 \cdot 6x$ ;; $24x(3x^2+1)^3$
! $(f \cdot g)'$, $f' \cdot g'$ değildir.
# Türevin olmadığı yerler
Sağdan ve soldan türev eşit değilse (köşe), fonksiyon sürekli değilse ya da teğet düşeyse türev yoktur. $|x|$ sıfırda süreklidir ama türevsizdir. Türevli olan süreklidir; tersi her zaman doğru değildir.
**Diferansiyel:** küçük değişimler için $dy = f'(x) \, dx$. $\sqrt{4,1}$ için $2 + \frac{1}{4} \cdot 0,1 = 2,025$.
= Türev :: Anlık değişim oranı; teğetin eğimi.
= Kesen :: Grafiği iki noktada kesen doğru.
= Zincir kuralı :: Bileşke fonksiyonun türevini veren kural.
= Diferansiyel :: Çok küçük bir değişimin doğrusal yaklaşımı.
* $f(x) = x^3 - 4x$ ise $f'(2)$ kaçtır? | 8 | 0 | 12 | 4 :: 3 · 4 − 4.
* $f(x) = \frac{1}{x}$ fonksiyonunun türevi? | $-\frac{1}{x^2}$ | $\frac{1}{x^2}$ | $\ln x$ | −1 :: $x^{-1}$ → $-x^{-2}$.
* $f(x) = (2x - 1)^3$ ise $f'(1)$ kaçtır? | 6 | 3 | 1 | 2 :: 3 · 1 · 2.
* $f(x) = |x - 2|$ hangi noktada türevli değildir? | x = 2 | x = 0 | x = −2 | Her yerde türevli :: Köşe noktası.
* Konumu $s(t) = t^2 + 3t$ olan cismin t = 4'teki hızı? | 11 | 28 | 8 | 7 :: 2t + 3.
@@ 12 7
% En ucuz kutu, en büyük alan, en kısa yol. Türev sıfır olunca durup bak.
# Teğet denklemi
$$ y - f(a) = f'(a)(x - a) $$
Normal doğru teğete diktir; eğimi $-\frac{1}{f'(a)}$.
# Artan, azalan, ekstremum
- $f' > 0$ ise f artan, $f' < 0$ ise azalan.
- $f'$ işareti + dan − ye geçerse **yerel maksimum**, − den + ya geçerse **yerel minimum**.
~ turev
! $f'(a) = 0$ ekstremum için yetmez. $x^3$'ün sıfırdaki türevi 0'dır ama işaret değişmez.
Kapalı aralıkta **mutlak** en büyük ve en küçük değer için kritik noktalar ile uçların değerlerini karşılaştır.
? $f(x) = x^3 - 3x$ fonksiyonunun yerel ekstremumları? ;; $f'(x) = 3x^2 - 3 = 0$, $x = \pm 1$. ;; İşaret: +, −, +. ;; x = −1'de yerel maksimum 2, x = 1'de yerel minimum −2.
# Optimizasyon
Adımlar: büyütülecek ya da küçültülecek niceliği yaz, tek değişkene indir, türevi sıfırla, anlamlı aralıkta denetle.
? 12 cm kenarlı kare kartonun köşelerinden x'lik kareler kesilip üstü açık kutu yapılıyor. En büyük hacim? ;; $V(x) = x(12 - 2x)^2$, $0 < x < 6$ ;; $V' = (12 - 2x)(12 - 6x) = 0$, x = 2 (x = 6 kutu vermez). ;; $V(2) = 2 \cdot 64 = 128$ cm³
= Yerel ekstremum :: Yakın çevresine göre en büyük ya da en küçük değer.
= Kritik nokta :: Türevin sıfır olduğu ya da bulunmadığı nokta.
= Optimizasyon :: Bir niceliği en iyi yapan değeri bulma.
= Normal doğru :: Teğete değme noktasında dik olan doğru.
* $f(x) = x^2$ eğrisinin x = 3 noktasındaki teğeti? | $y = 6x - 9$ | $y = 6x + 9$ | $y = 3x$ | $y = 9x - 18$ :: Eğim 6, (3, 9)'dan geçer.
* $f(x) = x^2 - 8x$ hangi aralıkta azalandır? | $(-\infty, 4)$ | $(4, \infty)$ | $(0, 8)$ | ℝ :: 2x − 8 < 0.
* Toplamı 20 olan iki sayının çarpımı en çok kaçtır? | 100 | 96 | 200 | 80 :: 10 · 10.
* $f'(a) = 0$ ve f' a'da − den + ya geçiyorsa a nedir? | Yerel minimum noktası | Yerel maksimum noktası | Süreksizlik noktası | Asimptot :: Önce azalan sonra artan.
* $f(x) = x^3 - 12x$ için yerel maksimum değer? | 16 | −16 | 12 | 0 :: x = −2: −8 + 24.
@@ 12 8
% Grafik yalan söylemez ama çizen seçim yapar. Hazır veriyi sorgulayarak okumak bu temanın işi.
# Araştırma tasarımları
| Tür | Soru örneği | Araç |
| Betimleyen | Öğrenciler ortalama kaç saat uyuyor? | Histogram, ortalama, standart sapma |
| Karşılaştıran | Kız ve erkeklerin uyku süreleri farklı mı? | Yan yana kutu grafikleri |
| İlişkilendiren | Ekran süresi ile uyku ilişkili mi? | Serpme diyagramı, r, iki yönlü tablo |
# Hazır veriyle çalışmak
TÜİK, Meteoroloji ve Dünya Bankası gibi kurumlar açık veri yayımlar. Kullanmadan önce sor: Tanım ne ("işsiz" kime denir)? Hangi yıl, hangi grup? Eksik veri var mı? Birim ne?
~ korelasyon
# Yanıltan grafikler
- Sıfırdan başlamayan sütun grafiği küçük farkı dev gösterir.
- Yüzde ile sayı karıştırılır: "%100 arttı" 1'den 2'ye olabilir.
- Uygun başlangıç yılı seçilerek eğilim tersine çevrilebilir.
- **Simpson paradoksu:** alt gruplarda görülen eğilim, gruplar birleşince tersine dönebilir.
! Örneklemi büyütmek yanlı seçimi düzeltmez. Bir milyon gönüllünün katıldığı anket, bin kişilik rastgele örneklemden kötü olabilir.
= Yanlılık :: Örneklemin evreni sistemli biçimde yanlış temsil etmesi.
= Simpson paradoksu :: Alt gruplardaki eğilimin birleşik veride tersine dönmesi.
= Açık veri :: Kurumların herkesin kullanımına sunduğu veri.
* İki okulun notlarını karşılaştırmak için en uygun gösterim? | Yan yana kutu grafikleri | Tek histogram | Serpme diyagramı | Daire grafiği :: Merkez ve yayılımı birlikte kıyaslar.
* Ekseni 95'ten başlayan sütun grafiğinde 96 ile 98 nasıl görünür? | Fark olduğundan büyük | Fark olduğundan küçük | Aynı | Görünmez :: Sütunlar 1'e 3 oranında çizilir.
* Bir internet sitesindeki gönüllü anketin temel sorunu nedir? | Örneklem yanlılığı | Verinin nicel olması | Çok hızlı olması | Grafik çizilememesi :: Katılanlar evreni temsil etmeyebilir.
* 2'den 5'e yükselen vaka sayısı yüzde kaç artmıştır? | 150 | 3 | 250 | 60 :: 3/2 = %150.
@@ 12 9
% Maarif'in 12. sınıf çerçevesinde integral yok; önceki programı işleyen 12. sınıflar için bu ek üniteyi hazırladık.
# Belirsiz integral
Türevi f olan fonksiyonu aramak:
$$ \int x^n dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1) $$
C sabiti unutulmaz; çünkü sabitin türevi sıfırdır.
? $\int (6x^2 - 4x + 1) dx$ ;; Terim terim: $\frac{6x^3}{3} - \frac{4x^2}{2} + x$ ;; $2x^3 - 2x^2 + x + C$
**Değişken değiştirme:** $\int 2x(x^2+1)^3 dx$ için $u = x^2 + 1$, $du = 2x\,dx$; sonuç $\frac{(x^2+1)^4}{4} + C$.
# Belirli integral
Eğrinin altını ince dikdörtgenlere böl, sayılarını sonsuza götür:
~ integral
Analizin Temel Teoremi alanla türevi birleştirir:
$$ \int_a^b f(x) dx = F(b) - F(a) $$
- Sınırlar yer değiştirirse işaret değişir. Aralık bölünebilir.
# Alan hesabı
x ekseninin altında kalan kısım integrale eksi katılır; alan için mutlak değer al. İki eğri arasında $\int_a^b (üst - alt) dx$.
? $y = x^2$ ile $y = x$ arasındaki alan? ;; Kesişim: $x^2 = x$, x = 0 ve 1. Arada doğru üstte. ;; $\int_0^1 (x - x^2) dx = \frac{1}{2} - \frac{1}{3}$ ;; $\frac{1}{6}$
= Ters türev :: Türevi verilen fonksiyona eşit olan fonksiyon.
= Riemann toplamı :: Alanı dikdörtgen alanları toplamıyla yaklaşık hesaplama.
= Belirli integral :: Sınırları belli olan ve sayı veren integral.
* $\int 3x^2 dx$ nedir? | $x^3 + C$ | $6x + C$ | $3x^3 + C$ | $x^3$ :: Türevi 3x²; sabit unutulmaz.
* $\int_0^2 (2x + 1) dx$ kaçtır? | 6 | 5 | 4 | 8 :: [x² + x] = 6.
* $\int_1^3 f(x) dx = 7$ ise $\int_3^1 f(x) dx$ kaçtır? | −7 | 7 | 0 | 1/7 :: Sınırlar ters döndü.
* $y = 4 - x^2$ ile x ekseni arasındaki alan? | 32/3 | 16/3 | 8 | 16 :: [4x − x³/3] −2'den 2'ye.
`);
