Oku('mantik', String.raw`
@@ s 1
% Doğru düşünmenin de bir dil bilgisi var.
# Mantık nedir?
Akıl yürütmelerin **geçerliliğini** inceler. Kurucusu Aristoteles (*Organon*), İslam dünyasında Fârâbî ve İbn Sina, modern dönemde Boole, Frege, Russell.
# Temel ilkeler
| İlke | Söyleyişi |
| Özdeşlik | A, A'dır |
| Çelişmezlik | A, aynı anda hem A hem A değil olamaz |
| Üçüncü hâlin olanaksızlığı | Ya A ya A değil |
| Yeter-sebep | Her şeyin bir nedeni vardır (Leibniz) |
**Doğruluk** önermenin, **geçerlilik** çıkarımın özelliğidir. "Tüm balıklar uçar; Boncuk balıktır; Boncuk uçar" geçerlidir ama öncülü yanlıştır.
= Çıkarım :: Öncüllerden sonuca ulaşma.
= Tutarlılık :: Önermelerin birlikte doğru olabilmesi.
* "Hem yağıyor hem yağmıyor" hangi ilkeyi çiğner? | Çelişmezlik | Özdeşlik | Yeter-sebep | Hiçbiri :: Aynı anda, aynı yerde.
* Geçerli çıkarımda ne olanaksızdır? | Öncüller doğruyken sonucun yanlış olması | Öncüllerin yanlış olması | Sonucun yanlış olması | İki öncül olması :: Tanım.
@@ s 2
% Sokrates iki bin dört yüz yıldır ölümlü; kıyas hâlâ sağ.
# Kavram
**İçlem** özellikler, **kaplam** kapsadığı bireyler; biri artarsa öteki azalır. Kavramlar arası ilişki: eşitlik, ayrıklık, tam girişimlilik, eksik girişimlilik. **Beş tümel:** cins, tür, ayrım, özgülük, ilinti.
# Önerme
| Tür | Simge | Örnek |
| Tümel olumlu | A | Bütün S, P'dir |
| Tümel olumsuz | E | Hiçbir S, P değildir |
| Tikel olumlu | I | Bazı S, P'dir |
| Tikel olumsuz | O | Bazı S, P değildir |
Çelişik çiftler: A-O ve E-I; biri doğruysa öteki yanlıştır.
# Kıyas
~ kiyas
Kurallar: üç terim; orta terim sonuçta bulunmaz ve en az bir kez dağıtılmış olur; iki olumsuzdan ve iki tikelden sonuç çıkmaz.
= Orta terim :: İki öncülde bulunup sonuçta bulunmayan terim.
= Kaplam :: Kavramın içine aldığı bireyler.
= İçlem :: Kavramın taşıdığı özellikler.
* "Bütün kediler memelidir" önermesinin çelişiği? | Bazı kediler memeli değildir | Hiçbir kedi memeli değildir | Bazı kediler memelidir | Bütün memeliler kedidir :: A-O.
* Kaplamı en geniş olan? | Canlı | Hayvan | Memeli | Kedi :: İçlemi en az.
@@ s 3
% Cümleleri p ve q'ya çevir; duygu gider, yapı kalır.
# Eklemler
~ mantik
| Eklem | Okunuş | Ne zaman yanlış? |
| ∧ | ve | Biri yanlışsa |
| ∨ | veya | İkisi de yanlışsa |
| ⇒ | ise | D ⇒ Y |
| ⇔ | ancak ve ancak | Değerler farklıysa |
De Morgan: "p ve q" değilse, "p değil veya q değil".
# Niceleyiciler
∀ her, ∃ en az bir. "Her öğrenci çalışkandır"ın değili: "**En az bir** öğrenci çalışkan değildir."
# Çıkarım kuralları
Modus ponens: p ⇒ q, p ∴ q. Modus tollens: p ⇒ q, q değil ∴ p değil.
! "Yağmur yağarsa yer ıslanır. Yer ıslak. Öyleyse yağmur yağdı." geçersizdir: hortum da olabilir.
= Totoloji :: Her durumda doğru olan önerme.
= Niceleyici :: "Her" ve "bazı" anlamı veren simge.
= Modus tollens :: Sonucun yanlışlığından koşulun yanlışlığını çıkarma.
* p doğru, q yanlış. Hangisi doğrudur? | p ∨ q | p ∧ q | p ⇒ q | p ⇔ q :: Veya için biri yeter.
* "Bütün kapılar kilitli"nin değili? | En az bir kapı kilitli değil | Hiçbir kapı kilitli değil | Bütün kapılar açık | Bazı kapılar kilitli :: ∀ → ∃.
@@ s 4
% "Bu cümle yanlıştır." Doğru mu, yanlış mı? İkisi de olamıyor.
# Safsatalar
Adam karalama, korkuluk, yanlış neden (ardından geldi, öyleyse ondan), aceleci genelleme, kaygan zemin, duyguya başvurma, bilgisizliğe başvurma ("Yok diyemezsin, o hâlde var").
# Paradoks
**Yalancı** (Epimenides), **yığın** (kaç taneyle yığın olur?), **Zenon** (Akhilleus kaplumbağayı geçemez mi?), **Russell** (kendini tıraş etmeyenleri tıraş eden berber).
# Çok değerli ve bulanık mantık
Lukasiewicz üç değerli; **Lütfi Zade** 1965'te bulanık mantığı kurdu: "Oda 0,7 sıcak." Klima, çamaşır makinesi, fren sistemlerinde kullanılır.
= Paradoks :: Doğru görünen öncüllerden çelişkiye varan akıl yürütme.
= Bulanık mantık :: Doğruluğun 0 ile 1 arasında derecelendiği mantık.
= Aceleci genelleme :: Az örnekten genel sonuca varma.
* Bulanık mantığın kurucusu? | Lütfi Zade | Aristoteles | Boole | Russell :: Azerbaycan kökenli bilim insanı.
* "Muska taktım, sınavı geçtim; demek ki muskadan." | Yanlış neden | Korkuluk | Kaygan zemin | Yanlış ikilem :: Ardışıklık neden değildir.
`);
