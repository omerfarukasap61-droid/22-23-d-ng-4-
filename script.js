// Tüm sınav verisi (100 Soru)
const quizData = [
  {
    "id": 1,
    "category": "GENEL CERRAHİ - Memede Kitle",
    "question": "54 yaşında kadın hasta memede ağrı şikayeti ile başvuruyor. Fizik muayenede özellik tespit edilmeyen hastada çekilen mammografi sonucu BIRADS 0 olarak bildiriliyor. Hasta ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "A) Ek görüntüleme gerekir. İlk olarak meme USG çekilmelidir.",
      "B) Hastada ilave tetkik veya ek incelemeye gerek yoktur. 1 yıl sonra rutin mammografi çektirmesi yeterlidir.",
      "C) Analjezik reçete edilmesi yeterlidir. 3 hafta sonra kontrol önerilir.",
      "D) Ek görüntüleme gerekir. İlk olarak meme MRG tercih edilmelidir.",
      "E) Poliklinik kontrolü ile taburcu edilebilir. Kontrolde ağrısı devam eder ise meme biyopsisi istenmelidir."
    ]
  },
  {
    "id": 2,
    "category": "GENEL CERRAHİ - Memede Kitle",
    "question": "Aşağıdakilerden hangisi memenin atipisiz proliferatif lezyonlarından biri değildir?",
    "options": [
      "A) Duktal ektazi",
      "B) Intraduktal papillom",
      "C) Duktal epitelyal hiperplazi",
      "D) Kompleks sklerozan lezyon",
      "E) Sklerozan adenozis"
    ]
  },
  {
    "id": 3,
    "category": "GENEL CERRAHİ - BOYUNDA KİTLE (OTO)",
    "question": "Foliküler tiroid kanseri ile ilgili aşağıdakilerden hangisi doğru değildir?",
    "options": [
      "A) Foliküler tiroid kanseri tanısı kapsüler veya vasküler invazyon varlığı ile konur. İİAB kesin tanıda oldukça etkindir.",
      "B) Foliküler tiroid kanseri iyot eksikliği olan bölgelerde daha sık görülür.",
      "C) Papiller kanserin aksine tanı anında lenf nodu metastazı sık değildir, ancak uzak metastaz bulunabilir.",
      "D) Foliküler tiroid kanseri genelde soliter tiroid lezyonları şeklinde görülür.",
      "E) Foliküler tiroid kanseri, tiroid kanserlerinin % 10'unu oluşturur. İyot eksikliği olan bölgelerde daha sık görülür."
    ]
  },
  {
    "id": 4,
    "category": "GENEL CERRAHİ - BOYUNDA KİTLE (OTO)",
    "question": "Tiroid bezine uygulanan ince iğne aspirasyon biyopsisi (İİAB) sonuçları ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) İİAB sonucu folliküler neoplazi olan hastalar için Bedhesta sisteminde beklenen malignite oranı %1-2'dir. Herhangi bir cerrahi müdahale ya da takip gerektirmeyen bir durumdur.",
      "B) İİAB sonuçları Bethesda sınıflandırmasına göre 6 gruba ayrılır.",
      "C) İİAB sonucu nondiagnostik olan hastalar için beklenen malignite oranı %5-10'dur. Bu hasta grubu için önerilen en ideal yaklaşım 4-6 hafta sonra ultrason eşliğinde İİAB işleminin tekrarıdır.",
      "D) İİAB sonucu malign olarak bildirilen hastalar için beklenen malignite oranı %97-99'dur. Cerrahi eksizyon önerilir ve genellikle tercih edilen total ya da totale yakın tiroidektomidir.",
      "E) İİAB sonucu AUS/FLUS olan hastalar için Bedhesta sisteminde beklenen malignite oranı %10-30'dur. Bu hasta grubunun yönetiminde tekrar İİAB ya da moleküler testler ile sonraki adımlara karar verilmesi önerilen algoritmalardandır."
    ]
  },
  {
    "id": 5,
    "category": "GENEL CERRAHİ - Morbid Obezite Cerrahisi",
    "question": "Ghrelin için aşağıda belirtilenlerden hangisi yanlıştır?",
    "options": [
      "A) Laparoskopik sleeve gastrektomi operasyonu sonrası ghrelin seviyeleri artar.",
      "B) Ghrelin seviyesi düşüklüğü kilo kaybına neden olur.",
      "C) Ghrelin mideden salgılanır.",
      "D) Açlık durumunda ghrelin seviyesi artar.",
      "E) Ghrelin önemli bir iştah arttırıcıdır."
    ]
  },
  {
    "id": 6,
    "category": "GENEL CERRAHİ - Morbid Obezite Cerrahisi",
    "question": "Aşağıdaki morbid obezite cerrahisi tekniklerinden hangisi çoğunlukla malabsorbtif değildir?",
    "options": [
      "A) Sleeve gastrektomi",
      "B) Biliopankreatik diversiyon (BPD)",
      "C) Bilio-Pankreatik Diversiyon + Duodenal Switch (BPD-DS)",
      "D) Mini Gastrik by-pass",
      "E) SADI-S (Single Anastomosis Duodeno-İleal by-pass)"
    ]
  },
  {
    "id": 7,
    "category": "GENEL CERRAHİ - Transplantasyon",
    "question": "Organ nakli ile ilgili yukarıda belirtilen tanımlamalardan doğru olanların hepsi hangi seçenekte ifade edilmektedir? I-Ortotopik transplantasyon durumunda hasta organın çıkartılarak yerine donör organın yerleştirilmesi gerekir. II-Singenetik transplantasyona örnek olarak tek yumurta ikizleri arasında yapılan nakiller gösterilebilir. III-Heterotopik transplantasyon greftin normal anatomik yerine nakledilmesidir. IV-İzogenetik transplantasyon aynı türden ancak farklı genetik yapılara sahip bireyler arasında yapılan nakillerdir. V-Ototransplantasyon bir greftin aynı bireyde bir anatomik bölgeden farklı bir anatomik bölgeye nakledilmesidir.",
    "options": [
      "A) I, II, III, V",
      "B) I, II, V",
      "C) I, V",
      "D) I, II, III, IV",
      "E) I, II, IV, V"
    ]
  },
  {
    "id": 8,
    "category": "GENEL CERRAHİ - Paratiroidin Cerrahi Hastalıkları",
    "question": "Sekonder hiperparatiroidizm ile ilgili aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
    "options": [
      "A) Uygulanacak cerrahi tedavi tüm paratiroid bezlerinin çıkarılması şeklinde olmalıdır.",
      "B) Artmış paratiroid hormonu fonksiyonu altı yıldan fazla devam ettiği durumlarda cerrahi tedavi gerekebilir.",
      "C) Renal transplantasyondan sonra bir yıl süreyle otonomi kazanmış artmış paratiroid fonksiyonu devam edebilir.",
      "D) Bulguları primer hiperparatiroidizm ile aynı karakterdedir.",
      "E) Sekonder hiperparatiroidizm genellikle yapılan renal transplantasyona bağlı kalsiyum kaçağının düzelmemesiyle ortaya çıkar."
    ]
  },
  {
    "id": 9,
    "category": "GENEL CERRAHİ - Paratiroidin Cerrahi Hastalıkları",
    "question": "Primer hiperparatiroidinin (PHPT) renal komplikasyonları ile ilgili olarak aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
    "options": [
      "A) Hastaların %50-75'inde böbrek taşı görülür.",
      "B) Olguların %80'inde böbrek fonksiyon bozukluğu vardır.",
      "C) Nefrokalsinozis hastaların %5-10'unda görülür.",
      "D) Kronik hiperkalsemi; poliüri, polidipsi ve noktüri yapabilir.",
      "E) Hipertansiyon PHPT'lilerin %50'sinde vardır."
    ]
  },
  {
    "id": 10,
    "category": "GENEL CERRAHİ - Paratiroidin Cerrahi Hastalıkları",
    "question": "İnsizyonel Herniler ile ilgili olarak aşağıda verilen bilgilerden yanlışı işaretleyin?",
    "options": [
      "A) Bu herniler hemen daima ameliyattan sonra 6 ay içinde ortaya çıkarlar.",
      "B) Tedavileri genellikle açık ya da laparoskopik mesh uygulamasıyla yapılır.",
      "C) Genellikle geniş defektli olduklarından inkanserasyon ve strangülasyon olasılıkları daha azdır.",
      "D) Yerleşimleri eski insizyonun yapıldığı yerdedir.",
      "E) Tüm abdominal operasyon geçiren hastaların yaklaşık %14'ünde görülürler."
    ]
  },
  {
    "id": 11,
    "category": "GENEL CERRAHİ - Paratiroidin Cerrahi Hastalıkları",
    "question": "Femoral herniler için yanlış olanı işaretleyiniz?",
    "options": [
      "A) Anteriorda conjuan tendon yer alır.",
      "B) Femoral kanaldan çıkarlar.",
      "C) Medialde laküner ligament bulunur.",
      "D) Lateralde femoral ven vardır.",
      "E) Posteriorda Cooper ligament yer alır."
    ]
  },
  {
    "id": 12,
    "category": "GENEL CERRAHİ - A. Apandisit",
    "question": "Akut apandisit'in fizik muayene bulguları ile tanı konulmasında doğruluk oranı erişkinlerde hangi yüzde aralığındadır?",
    "options": [
      "A) %70-90",
      "B) %10-30",
      "C) %30-50",
      "D) %50-70",
      "E) %100"
    ]
  },
  {
    "id": 13,
    "category": "GENEL CERRAHİ - A. Apandisit",
    "question": "Akut apandisit'in fizik muayene bulguları ile tanı konulmasında doğruluk oranı çocuklarda hangi yüzde aralığındadır?",
    "options": [
      "A) %50-70",
      "B) %10-30",
      "C) %30-50",
      "D) %70-90",
      "E) %100"
    ]
  },
  {
    "id": 14,
    "category": "GENEL CERRAHİ - A. Apandisit",
    "question": "Akut apandisit ameliyatının tarihsel gelişimi sırasında aşağıdakilerden hangi olay ameliyathane koşullarının ve antiseptik prensiplerin Joseph Lister tarafından tanımlanması öncesine tarihlenmektedir?",
    "options": [
      "A) 1736, ilk apandektomi (Cladius Amyand)",
      "B) 1886; akut apandisit adlandırması (R.H. Fitz)",
      "C) 1889, akut apandisitte erken apandektomi tarifi ve geniş kabul gören teknik (Charles McBurney)",
      "D) 1983; laparoskopik apandektomi (Semm)",
      "E) Hiçbiri"
    ]
  },
  {
    "id": 15,
    "category": "GENEL CERRAHİ - Safra Kesesi ve Safra Yolları Hastalıkları",
    "question": "Sağ üst kadran ağrısı, bulantı ve kusma şikayeti ile başvuran hastanın yapılan kan biyokimyası incelemesi normal sınırlarda rapor ediliyor. Kan sayımında beyaz küresi 8900 /mikro litre, nötrofil yüzdesi 75, C-reaktif proteini 25 mg/dl rapor ediliyor. Yapılan ultrasonografik batin incelemesinde safra kesesi boyutları normal sınırlarda izlenip duvar kalınlığı 5 mm ölçülüyor, içerisinde taş veya çamur gözlenmiyor. Aşağıdaki yaklaşımlardan hangisi yanlıştır?",
    "options": [
      "A) Hepsi",
      "B) Hasta derhal yatırılmalı ve kolesistektomi yapılmalıdır.",
      "C) Hasta derhal yatırılmalı ve endoskopik retrograt kolanjiopankreatografi ile safra yolları değerlendirilmelidir.",
      "D) Hasta derhal yatırılmalı ve perkütan kolesistostomi işlemi yapılmalıdır.",
      "E) Hasta yatırılmamalıdır. Herhangi bir tedaviye ihtiyaç gerektiren bir tablo bulunmamaktadır."
    ]
  },
  {
    "id": 16,
    "category": "GENEL CERRAHİ",
    "question": "Şiddetli karın ağrısı, bir defa kusma ile acile başvuran 82 yaşındaki hastada vital bulguları ateş: 39.7, Nabız: 130, KB: 100/50 mmHg, karın muayenesinde özellikle karının üst kısmında yaygın hassasiyet, rijidite mevcuttur. Laboratuvar tetkiklerinde Hb: 10g/100ml, Total bilirubin 8.2mg/100ml, Direkt bilirubin 5.3mg/100ml, SGOT: 75mg/100ml, SGPT: 85mg/100ml, serum amilaz 250 ünite/100ml, batın US grafisinde safra kesede birkaç adet akoustik gölge oluşturan ekojenik dansiteler mevcuttur, aynı zamanda koledok çapı 12 mm olduğu dikkati çekmektedir. Bu hastada aşağıdaki müdahalelerden hangisi daha uygundur?",
    "options": [
      "A) ERCP ve koledok drenajı",
      "B) Acil kolesistektomi",
      "C) Sıvı ve elektrolit replasmanı, kan transfüzyonu ve kuşak sefalosporin",
      "D) Acil kolesistostomi",
      "E) Acil kolesistektomi ve koledokotomi"
    ]
  },
  {
    "id": 17,
    "category": "GENEL CERRAHİ - Karın ağrısı Panel",
    "question": "Şiddetli karın ağrısı, bir defa kusma ile acile başvuran 82 yaşındaki hastada vital bulguları ateş: 39.7, Nabız: 130, KB: 100/50 mmHg, karın muayenesinde özellikle karnın üst kısmında yaygın hassasiyet, rijidite mevcuttur. Laboratuvar tetkiklerinde Hb: 10g/100ml, Total bilirubin 8.2mg/100ml, Direkt bilirubin 5.3mg/100ml, SGOT: 75mg/100ml, SGPT: 85mg/100ml, serum amilaz 250 ünite/100ml, batın US grafisinde safra kesede birkaç adet akoustik gölge oluşturan ekojenik dansiteler mevcuttur, aynı zamanda koledok çapı 12 mm olduğu dikkati çekmektedir. Bu hastada tanı olarak aşağıdakilerden hangisi daha uygundur?",
    "options": [
      "A) Akut kolanjit",
      "B) Akut kolesistit",
      "C) Akut viral hepatit",
      "D) Akut pankreatit",
      "E) Akut hemolitik anemi"
    ]
  },
  {
    "id": 18,
    "category": "GENEL CERRAHİ - Mide ve İnce Barsak Hastalıkları Cerrahisi",
    "question": "Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
    "options": [
      "A) E-cadherin mutasyonu",
      "B) Mikrosatellit instabilitesi",
      "C) APC gen mutasyonu",
      "D) COX-2 amplikasyonu",
      "E) C-erb B2 opresyonu"
    ]
  },
  {
    "id": 19,
    "category": "GENEL CERRAHİ - Mide ve İnce Barsak Hastalıkları Cerrahisi",
    "question": "Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
    "options": [
      "A) Pepsinojen",
      "B) Gastrik asit",
      "C) Mukus",
      "D) Gastrin",
      "E) İntrensek faktör"
    ]
  },
  {
    "id": 20,
    "category": "GENEL CERRAHİ - Özofagus Hastalıkları Cerrahisi",
    "question": "Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
    "options": [
      "A) pH monitorizasyonu",
      "B) İmpedans",
      "C) Özofagus transit sintigrafisi",
      "D) Özofagus manometresi",
      "E) Endoskopi"
    ]
  },
  {
    "id": 21,
    "category": "GENEL CERRAHİ - Özofagus Hastalıkları Cerrahisi",
    "question": "Yutma fizyolojisinde aşağıdaki olaylar hangi sıra ile oluşur? 1. Dilin yukarıya hareketi 2. Hyoidin yükselmesi 3. Yumuşak damağın yükselmesi 4. Larinksin yükselmesi 5. Epiglottisin kapanması",
    "options": [
      "A) 1-3-2-4-5",
      "B) 1-2-3-4-5",
      "C) 5-4-3-2-1",
      "D) 5-1-2-3-4",
      "E) 1-3-4-5-2"
    ]
  },
  {
    "id": 22,
    "category": "GENEL CERRAHİ - Dijital Rektal Muayene",
    "question": "Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir.",
      "B) Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir.",
      "C) Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir.",
      "D) GİS kanamasından şüphelenilen hastalarda hematokezya veya melena olup olmadığı değerlendirilebilir.",
      "E) İşlem öncesi hastaya muayenenin nasıl yapılacağı, neden yapılacağı konusunda bilgi verilmelidir."
    ]
  },
  {
    "id": 23,
    "category": "GENEL CERRAHİ - Meme Aksiller Bölge Muayenesi",
    "question": "Aşağıdaki ifadelerden doğru olanı işaretleyiniz.",
    "options": [
      "A) 40 yaş üzerindeki hastaların mamografi ile yıllık taranması erken meme kanseri tanısı açısından çok önemlidir.",
      "B) Kadınlarda memede ele gelen kitle olunca ilk olarak meme MR çekilmelidir.",
      "C) Meme kanseri tanısı koyabilmek için mutlaka meme MR çekmek gerekir.",
      "D) Meme kanserinin en sık ve en yaygın belirtisi memede ağrıdır.",
      "E) Meme kanseri tanısı konulan kadınlarda en sık hastaneye başvuru nedeni, kanlı meme başı akıntısı olmasıdır."
    ]
  },
  {
    "id": 24,
    "category": "GENEL CERRAHİ - İntestinal Obstrüksiyonlar",
    "question": "Aşağıdakilerden hangisi paralitik ileus etiyolojisinde yer almaz?",
    "options": [
      "A) İnvajinasyon",
      "B) Abdominal operasyon",
      "C) Karın travması",
      "D) Renal kolik",
      "E) Hipopotasemi"
    ]
  },
  {
    "id": 25,
    "category": "GENEL CERRAHİ - Tıkanma Sarılığına Yaklaşım",
    "question": "Aşağıdakilerden hangisi ekstrahepatik kolestaz nedenlerinden değildir?",
    "options": [
      "A) Kronik hepatit",
      "B) Koledokolitiazis",
      "C) Kolanjiokarsinom",
      "D) Primer sklerozan kolanjit",
      "E) Kronik pankreatit"
    ]
  },
  {
    "id": 26,
    "category": "GENEL CERRAHİ - İntestinal Obstrüksiyonlar",
    "question": "Bulantı, kusma, gaz ve gayta çıkaramama şikayetleri olan 77 yaşında erkek hastada fizik muayenede solda daha belirgin olmak üzere batında yaygın distansiyon, yaygın hassasiyet, defans ve rebaund mevcut. Ateşi 39 C olarak ölçülmüş. Kan değerlerinde lökosit sayımı 22000/mm3. Ayakta direk batın grafisinde kahve çekirdeği manzarası mevcut. Bir sonraki adım olarak aşağıdakilerden hangisi en uygundur?",
    "options": [
      "A) Acil laparotomi",
      "B) Laksatif verilmesi",
      "C) Baryum enema yapılması",
      "D) Sigmoidoskopi",
      "E) Peritoneal lavaj"
    ]
  },
  {
    "id": 27,
    "category": "GENEL CERRAHİ - Karaciğer Kistleri",
    "question": "I-Perikist vücudun kiste karşı gösterdiği reaksiyon sonucu, en dışta kisti çevreleyen konağa ait bir fibröz adventisyal tabakadır. II-E.granulosus'un neden olduğu kistler en sık akciğerde gözükür. III-Kist hidatik çoğu zaman asemptomatiktir. IV-Laboratuvarda lökositoz ve eozinofili tablosu hakimdir. V-Serolojik testler tanı ve takipte önemlidir. Negatif olması kist hidatik tanısını dışlar. Kist hidatik ile ilgili yukarıdaki ifadelerden doğru olanların hepsinin bir arada bulunduğu seçenek hangisidir?",
    "options": [
      "A) I, III, IV",
      "B) I, II, III, V",
      "C) I, III, V",
      "D) I, IV",
      "E) I, II, V"
    ]
  },
  {
    "id": 28,
    "category": "GENEL CERRAHİ - Anorektal Selim Hastalıklar",
    "question": "I-İnternal hemoroid, anal kanalın 1/3 proksimal kısmından, squamoz epitel ile örtülü bölgesinden gelişir. II-Kabızlık, diyare, gebelik, doğum vb durumlar hemoroidal hastalığa predispozasyon oluşturan faktörlerdendir. III-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrısız, defekasyon esnasında ve takiben oluşur. IV-Evre 3 hemoroidal hastalıkta hemoroid pakeleri sürekli dışarıda ve irredüktabldir. V-Hemoroidal hastalıkta tedavinin ana kuralı konstipasyonun, dolayısıyla ıkınmanın önlenmesidir, bunun için yumuşak kıvamda bol dışkı yapmalarının sağlanması gereklidir. Hemoroidal hastalık ile ilgili yukarıdaki bilgilerden doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
    "options": [
      "A) II, III, V",
      "B) I, V",
      "C) I, II, III, IV, V",
      "D) I, II, III, V",
      "E) III, IV, V"
    ]
  },
  {
    "id": 29,
    "category": "GENEL CERRAHİ - Anorektal Selim Hastalıklar",
    "question": "Rektal prolapsus ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "A) İleri yaşta ve kadınlarda daha sık görülür.",
      "B) Rektum duvarının bir kısmının ya da tüm çevresiyle defekasyon sırasında anüsten dışarı doğru çıkmasıdır.",
      "C) Rektumun bağlarının ve pelvik taban kaslarının zayıflığı nedenidir.",
      "D) Mültiparite, kronik konstipasyon, anal diyare, proktitis rektal prolapsusa predispozasyon oluşturan durumlar arasındadır.",
      "E) Frykman Goldberg ameliyatı rektal prolapsus tamirinde uygulanan abdominal cerrahi girişimlerden biridir."
    ]
  },
  {
    "id": 30,
    "category": "GENEL CERRAHİ - Anorektal Selim Hastalıklar",
    "question": "Anal apse ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) En sık gözüken anal apse iskiorektal apsedir.",
      "B) Anal apse gelişen hastaların %15-40'ında fistül gelişir.",
      "C) Anal apse acil cerrahi müdahale gereken bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir.",
      "D) Erkek cinsiyette daha sık gözükür.",
      "E) Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır."
    ]
  },
  {
    "id": 31,
    "category": "GENEL CERRAHİ - Kalın Barsağın Cerrahi Hastalıkları",
    "question": "Rektum kanseri ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) Sfinkteri tutmuş rektum kanseri cerrahisinde sfinkterlerin eksize edildiği, kalıcı kolostomi açılan operasyonun ismi Hartmann Prosedürüdür.",
      "B) İleri evre rektum kanseri olan hastalarda kanserin çekum boşluğuna ve peritona yayılmasına peritoneal karsinomatozis denir.",
      "C) T3-4 N1, M0 olan hastalarda neoadjuvan Kemoredyoterapi (NKRT) ile tedaviye başlanır.",
      "D) Evrelemi tümörün duvardaki derinliği, lenf düğümü ve uzak metastazın değerlendirilmesi için yapılır.",
      "E) Barsak alışkanlıklarında değişme, tenesmus ve rektal kanama ilk bulgu olabilir."
    ]
  },
  {
    "id": 32,
    "category": "GENEL CERRAHİ - Kalın Barsağın Cerrahi Hastalıkları",
    "question": "Aşağıdaki kolorektal bölge kanserlerinden hangisi gizli kanama ve anemiye en sık sebep olur?",
    "options": [
      "A) Sağ kolon kanseri",
      "B) Rektum kanseri",
      "C) Sol kolon kanseri",
      "D) Transvers kolon kanseri",
      "E) Sigmoid kolon kanseri"
    ]
  },
  {
    "id": 33,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Postpartum Kanama",
    "question": "Postpartum kanamada kanama miktarının tespitinde en duyarlı yöntem hangisinde verilmiştir?",
    "options": [
      "A) Arterial-venöz satirasyon farkı",
      "B) Kan hemoglobin düzeyi",
      "C) Kan hematokrit düzeyi",
      "D) Vaginal kanama miktarı",
      "E) Hipotansiyon/taşikardi derecesi"
    ]
  },
  {
    "id": 34,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Jinekolojide Anamnez/Muayene Ve Tanı Yöntemleri",
    "question": "Monsel solusyonu kolposkopide hangi amaçla kullanılır?",
    "options": [
      "A) Kanamayı durdurmak",
      "B) Servikal displastik hücrelerin tespiti",
      "C) Vaginal displastik hücrelerin tespiti",
      "D) Vulvar displastik hücrelerin tespiti",
      "E) Servikal metaplastik hücrelerin tespiti"
    ]
  },
  {
    "id": 35,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Jinekolojide Anamnez/Muayene Ve Tanı Yöntemleri",
    "question": "35 yaşında kadın, 5 yıllık evli olup çocuk isteği nedeni ile 1 yıldır tedavi görmektedir. Daha önce 30 günde bir adet görürken son adetinin 3 gün gecikmesi nedeni ile polikliniğe başvuruyor. Buna göre aşağıdaki verilen tetkiklerden hangisi öncelikte istenmez?",
    "options": [
      "A) Kanda LH tetkiki",
      "B) Kanda progesteron tetkiki",
      "C) Kanda FSH tetkiki",
      "D) TSH tetkiki",
      "E) Kanda HCG testi"
    ]
  },
  {
    "id": 36,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Anormal Uterin Kanama",
    "question": "Menstruasyon kanamasının 80 ml'den fazla olması aşağıdakilerden hangisiyle ifade edilir?",
    "options": [
      "A) Menoraji",
      "B) Hipomenore",
      "C) Oligomenore",
      "D) Polimenore",
      "E) Metroraji"
    ]
  },
  {
    "id": 37,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Puerperal Dönem Ve Hastalıkları",
    "question": "Aşağıdakilerden hangisi postpartum enfeksiyonlardan değildir?",
    "options": [
      "A) Rinit",
      "B) Endometrit",
      "C) Tromboflebit",
      "D) Mastit",
      "E) Atelektazi"
    ]
  },
  {
    "id": 38,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Anormal Uterin Kanama",
    "question": "Anormal vaginal kanama sebebinin polip olduğunu düşünüyorsak aşağıdakilerden hangisiyle ilişkili olduğunu varsayarız?",
    "options": [
      "A) cervix",
      "B) vagen",
      "C) vulva",
      "D) tuba",
      "E) over"
    ]
  },
  {
    "id": 39,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Fetal Büyüme Bozuklukları Ve Fetal Distres",
    "question": "Aşağıdakilerden hangisi fetal büyüme kısıtlılığı nedeni değildir?",
    "options": [
      "A) Maternal obezite",
      "B) Plasental disfonksiyon",
      "C) Kromozom anomalisi",
      "D) Fetal anomali",
      "E) Konjenital enfeksiyonlar"
    ]
  },
  {
    "id": 40,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Kontrasepsiyon",
    "question": "Aşağıdaki kontraseptif yöntemlerden hangisi emziren kadınlarda uygun değildir?",
    "options": [
      "A) Kombine oral kontraseptifler",
      "B) Rahim içi araç",
      "C) Mini pil",
      "D) Servikal kap",
      "E) Kondom"
    ]
  },
  {
    "id": 41,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Antenatal Kanama",
    "question": "Aşağıdakilerden hangisi plasenta dekolmanı komplikasyonlarından değildir?",
    "options": [
      "A) Fetal makrozomi",
      "B) Dissemina intravasküler koagulasyon",
      "C) Couvelier uterus",
      "D) Fetal hipoksi veya ölüm",
      "E) Oligohydramnios"
    ]
  },
  {
    "id": 42,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Anormal Doğum Eylemi ve Operatif Doğumlar",
    "question": "Aşağıdakilerden hangisi distozi nedenlerinden değildir?",
    "options": [
      "A) Fetusun occiput anterior prezentasyonu",
      "B) Fetusun transvers prezentasyonu",
      "C) Makrozomik fetus",
      "D) Koryoamnionit",
      "E) Fetusun occiput transvers prezentasyonu"
    ]
  },
  {
    "id": 43,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Obstetride Anamnez-Muayene Ve Tanı Yöntemleri",
    "question": "Aşağıdakilerden hangisi elektronik fetal kalp hızı monitorizasyonunda/NST'de baseline kalp hızından oluşan dalgalanmaları tanımlar?",
    "options": [
      "A) Varyabilite",
      "B) Reaktivite",
      "C) Deselerasyon",
      "D) Akselerasyon",
      "E) Non-reaktivite"
    ]
  },
  {
    "id": 44,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Obstetride Anamnez-Muayene Ve Tanı Yöntemleri-I",
    "question": "Fetal umblikal kord basısı/aortik baroreseptör uyarıya bağlı hangi bulgu fetal kalp hızı monitorizasyonunda saptanır?",
    "options": [
      "A) Variable deselerasyon",
      "B) Akselerasyon",
      "C) Erken deselerasyon",
      "D) Varyabilite azalması",
      "E) Varyabilite artışı"
    ]
  },
  {
    "id": 45,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Obstetride Anamnez-Muayene Ve Tanı Yöntemleri",
    "question": "Doğum eylemi sırasında fetal hipoksi/aortik kemoreseptör uyarıya bağlı hangi bulgu fetal kalp hızı monitorizasyonunda saptanır?",
    "options": [
      "A) Geç deselerasyon",
      "B) Erken deselerasyon",
      "C) Variable deselerasyon",
      "D) Akselerasyon",
      "E) Varyabilite artışı"
    ]
  },
  {
    "id": 46,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Gebelik İle İlişkili Hipertansif Hast., Eklampsi, HELLP-Send.-II",
    "question": "MgSO4 tedavisi verilen bir eklamptik gebede, serum magnezyum seviyesi 16 mg/dL olduğunda aşağıdakilerden hangisinin olması beklenir?",
    "options": [
      "A) Kardiyopulmoner arrest",
      "B) Patella refleksinin kaybı",
      "C) Solunum depresyonu",
      "D) Hipotansiyon",
      "E) Oligüri"
    ]
  },
  {
    "id": 47,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Gebelik İle İlişkili Hipertansif Hast., Eklampsi, HELLP-Send.-I",
    "question": "Aşağıdakilerden hangisi preeklampsi tanısı koyduran kriterlerden biri değildir?",
    "options": [
      "A) Ödem",
      "B) Hipertansiyon",
      "C) Proteinüri",
      "D) Trombositopeni",
      "E) Karaciğer enzimlerinde yükselme"
    ]
  },
  {
    "id": 48,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Gebelik İle İlişkili Hipertansif Hast., Eklampsi, HELLP-Send.-II",
    "question": "Preeklampsi için aşağıdakilerden hangisi yanlış olarak ifade edilmiştir?",
    "options": [
      "A) Tanısı için proteinürinin olması şarttır.",
      "B) Tüm gebeliklerde gelişmekle birlikte nulliparlarda daha sıktır.",
      "C) Eklamptik kriz en sık doğum öncesi dönemde gelişir.",
      "D) Bilinen en etkin tedavisi doğumdur.",
      "E) Plasenta dekolmanı riski normalden fazladır."
    ]
  },
  {
    "id": 49,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Gebelik İle İlişkili Hipertansif Hast., Eklampsi, HELLP-Send.-II",
    "question": "Pre-eklampsi olan gebelerde maternal mortaliteyi arttıran en önemli komplikasyon aşağıdakilerden hangisidir?",
    "options": [
      "A) İntraserebral kanama",
      "B) Plasenta dekolmanı",
      "C) Karaciğer enzimlerinde yükselme",
      "D) Akut böbrek yetmezliği",
      "E) Trombositopeni"
    ]
  },
  {
    "id": 50,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Serviks Kanseri, Taraması, HPV Ve Anormal Servikal Sitoloji",
    "question": "HPV infeksiyonunun sitopatolojik incelemede patognimonik özelliği hangisidir?",
    "options": [
      "A) Koilositoz",
      "B) Parakeratoz",
      "C) Spongiozis",
      "D) Akantozis",
      "E) Hiçbiri"
    ]
  },
  {
    "id": 51,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Serviks Kanseri, Taraması, HPV Ve Anormal Servikal Sitoloji-",
    "question": "Hangi jinekolojik kansere karşı aşı geliştirme çalışmaları yapılmaktadır?",
    "options": [
      "A) Serviks",
      "B) Tuba",
      "C) Endometrium",
      "D) Vulva",
      "E) Over"
    ]
  },
  {
    "id": 52,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Serviks Kanseri, Taraması, HPV Ve Anormal Servikal Sitoloji-I",
    "question": "Aşağıdakilerden hangisi invaziv serviks kanseri için uyarıcı olacak kolposkopi bulgularından değildir?",
    "options": [
      "A) Ektropion",
      "B) Servikste kıvrımlı, düzensiz seyir gösteren atipik damarlar",
      "C) Temasla kanamalı, ülsere, düzensiz alan varlığı",
      "D) Lugol negatif alanlar",
      "E) Asetik asit ile beyaz boyanan alanlar"
    ]
  },
  {
    "id": 53,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Üreme Fizyolojisi, İnfertilite Ve Etik-",
    "question": "Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
    "options": [
      "A) Blastosist",
      "B) Zigot",
      "C) Morula",
      "D) Blastomer",
      "E) Gastrula"
    ]
  },
  {
    "id": 54,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Erken Doğum Ve Erken Membran Rüptürü",
    "question": "Son adet tarihine göre 36. gebelik haftasında olan ve su gelişi şikayeti ile tarafımıza başvuran hastanın NST'si gösterildiği gibidir. Hastaya bundan sonraki yaklaşım için aşağıdakilerden hangisi en uygundur?",
    "options": [
      "A) Acil sezaryen ile doğum",
      "B) Hemen doğum indüksiyonu ile normal doğum",
      "C) 37. gebelik haftasına kadar beklenip 37. gebelik haftasında iken doğum indüksiyonu",
      "D) 37. gebelik haftasında iken sezaryen ile doğum",
      "E) 40. gebelik haftasında iken sezaryen ile doğum"
    ]
  },
  {
    "id": 55,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Vulva Ve Vaginanın Benign Patolojileri",
    "question": "Aşağıdakilerden hangisi Candida vajiniti için doğru ifade/ifadeleri yansıtmaktadır? I- Vajinal ph > 4.5'dur. II- Peynir kesiği şeklinde tipik vajinal akıntı mevcuttur. III- En sık etken; Candida glabrata'dır. IV- Vulvar kaşıntı ve ağrı ile birliktedir.",
    "options": [
      "A) II, IV",
      "B) I, II",
      "C) I, II, IV",
      "D) II, III, IV",
      "E) I, II, III, IV"
    ]
  },
  {
    "id": 56,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Erken Doğum Ve Erken Membran Rüptürü",
    "question": "Serklaj aşağıdaki hangi durum için kontrendike değildir?",
    "options": [
      "A) 20 mm servikal uzunluk + < 37 gebelik haftası erken doğum öyküsü",
      "B) Erken membran rüptürü",
      "C) Ölü fetus",
      "D) Anomalili fetus",
      "E) 11-14 tarama testi uygulanmamış fetus"
    ]
  },
  {
    "id": 57,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Pelvik Taban Disfonksiyonu Ve İlişkili Klinik Durumlar",
    "question": "Aşağıdakilerden hangisi Pelvik Taban Disfonksiyonu için risk faktörlerinden değildir?",
    "options": [
      "A) Siyah ırk",
      "B) Kontrolsüz diyabet",
      "C) Geçirilmiş pelvik taban cerrahisi",
      "D) Hipoestrojenemi",
      "E) İleri yaş"
    ]
  },
  {
    "id": 58,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Obstetride Anamnez-Muayene Ve Tanı Yöntemleri-I",
    "question": "Doğum eylemi sırasında fetal başın basıya uğramasına bağlı hangi bulgu fetal kalp hızı monitorizasyonunda saptanır?",
    "options": [
      "A) Erken deselerasyon",
      "B) Geç deselerasyon",
      "C) Variable deselerasyon",
      "D) Akselerasyon",
      "E) Varyabilite artışı"
    ]
  },
  {
    "id": 59,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Puerperal Dönem Ve Hastalıkları",
    "question": "Aşağıdakilerden hangisi postpartüm en sık görülen enfeksiyonlardan değildir?",
    "options": [
      "A) Rinit",
      "B) Endometrit",
      "C) Üriner enfeksiyon",
      "D) Pnömoni",
      "E) Atelektazi"
    ]
  },
  {
    "id": 60,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Çoğul Gebelikler",
    "question": "Aşağıdaki ultrasonografi bulgulardan hangisi monokoryonik ikiz gebelik açısından en güçlü indikatördür?",
    "options": [
      "A) Ayırıcı membran kalınlığının 1 mm olması",
      "B) Lambda işareti",
      "C) Koryonisite",
      "D) Erken gebelik yolk kesesi",
      "E) İkiz tepe işareti"
    ]
  },
  {
    "id": 61,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Çoğul Gebelikler",
    "question": "Normal doğum eyleminde fetusun expulsiyonunda en etkili kuvvet hangisinde doğru verilmiştir?",
    "options": [
      "A) Maternal intraabdominal basınç",
      "B) Uterin kontraksiyon",
      "C) Servikal açılma",
      "D) İntense kontraksiyonlar",
      "E) Servikal açılma ve uterin kontraksiyonlar"
    ]
  },
  {
    "id": 62,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Çoğul Gebelikler",
    "question": "İkiz normal doğum eyleminde ortalama beklenen maternal kan kaybı ne kadardır?",
    "options": [
      "A) 1000 ml",
      "B) 500 ml",
      "C) 750 ml",
      "D) 250 ml",
      "E) 1500 ml"
    ]
  },
  {
    "id": 63,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Spontan Vajinal Doğum Ve Makat Gelişler",
    "question": "Normal doğum eyleminde her bir uterin kontraksiyonda amniotik sıvıya uygulanan basıncın ortalama miktarı hangisinde doğru verilmiştir?",
    "options": [
      "A) 40 mmHg",
      "B) 200 mmHg",
      "C) 100 mmHg",
      "D) 10 mmHg",
      "E) 1 mmHg"
    ]
  },
  {
    "id": 64,
    "category": "KADIN HASTALIKLARI VE DOĞUM - Postpartum Kanama",
    "question": "Masif postpartum kanaması olan olguda masif transfüzyon yapıldığı durumda hangi kan tetkiki takibine öncelikte gereksinim yoktur?",
    "options": [
      "A) Kreatinin",
      "B) Kalsiyum",
      "C) Hematokrit",
      "D) INR",
      "E) Potasyum"
    ]
  },
  {
    "id": 65,
    "category": "ÜROLOJİ - BPH",
    "question": "Aşağıdaki ilaç gruplarından hangisi Benign Prostat Hiperplazisi (BPH)'nin semptomatik tedavisinde kullanılmamaktadır?",
    "options": [
      "A) Antienflamatuarlar",
      "B) Alfa blokörler",
      "C) Antimuskarinikler",
      "D) 5 alfa redüktaz enzim inhibitörleri",
      "E) PDE5 enzim inhibitörleri"
    ]
  },
  {
    "id": 66,
    "category": "ÜROLOJİ - BPH",
    "question": "BPH ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "A) 60'lı yaşlardaki erkeklerin %60'ında BPH'a bağlı semptomlar mevcuttur.",
      "B) Medikal Tedavide kullanılan alfa-blokör ilaçlar hastalığın progresyonunu yavaşlatırlar.",
      "C) 6 aydan uzun süredir alfa redüktaz inhibitörü kullanan hastaların serum PSA değerlerinde bir değişiklik olmaz.",
      "D) Her BPH hastasında ilk seçenek TUR-P operasyonudur.",
      "E) Yaş arttıkça leyding hücrelerinden salgılanan testosteron düzeyleri azaldığından prevalansı da azalmaktadır."
    ]
  },
  {
    "id": 67,
    "category": "ÜROLOJİ - GÜS Travmaları",
    "question": "AAST renal hasar dereceleme skalasına göre aşağıdakilerden hangisi doğru değildir?",
    "options": [
      "A) Grade III böbrek yaralanmasında üriner ekstravazasyonu olur.",
      "B) Grade I böbrek yaralanması subkapsüler hematomu tanımlar.",
      "C) Grade II böbrek yaralanmasında korteks laserasyonu 1 cm'den küçüktür.",
      "D) Renal pedikül kopması Grade V olarak sınıflandırılır.",
      "E) İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır."
    ]
  },
  {
    "id": 68,
    "category": "ÜROLOJİ - GÜS Travmaları",
    "question": "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "A) Penil fraktür olgularında penis sağlam kavernöz cisim kısmına doğru eğilmiştir.",
      "B) Posterior üretra travmasının en sık nedeni iyatrojenik travmalardır.",
      "C) Mesanenin intraperitoneal yüzündeki büyük rüptürler geniş lümen sonda ile konservatif tedavi edilebilir.",
      "D) Üreter travmalarının çoğu ateşli silah yaralanmaları nedeniyle gelişir.",
      "E) Derece 3 böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır."
    ]
  },
  {
    "id": 69,
    "category": "ÜROLOJİ - GÜS Nonspesifik Enfeksiyonları",
    "question": "3 yaşında nonspesifik toplum kökenli üriner sistem enfeksiyonu geçiren bir kız çocuğunda USE tedavisinde aşağıdaki antibiyotiklerin hangisi belirtilen dozlarda kullanılamaz?",
    "options": [
      "A) Siprofloksasin 10-20 mg/kg/gün",
      "B) Seftriakson 50-75 mg/kg/gün",
      "C) Trimetoprim 6-12 mg/kg/gün",
      "D) Sulfametaksazol 30-60 mg/kg/gün",
      "E) Gentamisin 5-7.5 mg/kg/gün"
    ]
  },
  {
    "id": 70,
    "category": "ÜROLOJİ - Nonspesifik Enfeksiyonları",
    "question": "Aşağıdakilerden hangisi Yenidoğan dönemi Üriner Sistem Enfeksiyonu (ÜSE) bulgularından değildir?",
    "options": [
      "A) Dizüri",
      "B) Uzamış sarılık",
      "C) Hipotermi",
      "D) Ateş",
      "E) Kusma"
    ]
  },
  {
    "id": 71,
    "category": "ÜROLOJİ - Cinsel Yolla Bulaşan Hastalıklar",
    "question": "Aşağıdaki CYBE'dan hangisinde yapılan fizik muayenede genital bölgede bulunan papüller zaman içinde tipik olarak ortası çökük veziküller şeklini alarak sonrasında ülserleşir?",
    "options": [
      "A) Genital Herpes",
      "B) Şankroid",
      "C) Lenfogranuloma Venerum",
      "D) Genital Siğil",
      "E) Conduloma Accuminata"
    ]
  },
  {
    "id": 72,
    "category": "ÜROLOJİ - Cinsel Yolla Bulaşan Hastalıklar",
    "question": "Aşağıdakilerden hangisi Cinsel yolla bulaşan enfeksiyonlardan (CYBE) Lenfogranuloma Venerum'a neden olan patojendir?",
    "options": [
      "A) Clamydia Trachomatis",
      "B) Treponema Pallidum",
      "C) Human Papilloma Virus (özellikle Tip 6 ve Tip 11)",
      "D) Herpes Simpleks Virüs",
      "E) Heamophilus Ducrei"
    ]
  },
  {
    "id": 73,
    "category": "ÜROLOJİ - Obstrüktif Üropati",
    "question": "UÇEP 2021'de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisidir?",
    "options": [
      "A) İdrar kaçırma",
      "B) Sık idrara çıkma",
      "C) Ani sıkışma",
      "D) İdrar retansiyonu",
      "E) Kabızlık"
    ]
  },
  {
    "id": 74,
    "category": "ÜROLOJİ - Obstrüktif Üropati",
    "question": "Obstrüktif Üropatiyle ilgili aşağıdaki ifadelerden hangisi doğru değildir?",
    "options": [
      "A) Akut üriner retansiyonlar genellikle asemptomatiktir.",
      "B) Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.",
      "C) Suprapubik aspirasyon yaparken sterilite şartlarına özen gösterilmelidir.",
      "D) BPH'ya bağlı infravezikal obstrüksiyon kronik böbrek yetmezliğine neden olabilir.",
      "E) Hastaların kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır."
    ]
  },
  {
    "id": 75,
    "category": "ÜROLOJİ - Ürolojide Enstrümantasyon",
    "question": "Sistoskopi endikasyonlarından olmayan hangisidir?",
    "options": [
      "A) Böbreğe perkütan nefrostomi konulması amacıyla",
      "B) Mesaneden histolojik ve sitolojik örnek almak amacıyla",
      "C) Üretere kateter veya stand yerleştirmek amacıyla",
      "D) Makroskopik veya mikroskobik hematüri de tanı amacıyla",
      "E) Üst üriner sistemi retrograd pyelografi ile görüntülemek amacıyla"
    ]
  },
  {
    "id": 76,
    "category": "ÜROLOJİ - Ürolojide Enstrümantasyon",
    "question": "Üretral kateterizasyon konusu ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) French (F) üretral kateterin uzunluğunu ifade eden bir ölçü birimidir.",
      "B) Mesanenin uzun süreli kateterizasyonunda balonlu kateterler tercih edilmelidir.",
      "C) Üretral kateterizasyon sırasında kullanılacak olan suda eriyen steril içerikli lubrikanlar işlemi kolaylaştırır.",
      "D) Üretral yoldan kateter takılamayan hastalara perkütan sistostomi takılması alternatif bir yoldur.",
      "E) Farklı büyüklükte french(F) ölçülerine sahip üretral kateterler mevcuttur."
    ]
  },
  {
    "id": 77,
    "category": "ÜROLOJİ - GÜS Konjenital Anomalileri",
    "question": "Konjenital üriner sistem anomalileri ile ilgili doğru ifade aşağıdaki hangisidir?",
    "options": [
      "A) Hipospadias olgularında prepisyum defekti ve peniste eğrilik (kordi) eşlik edebilir.",
      "B) Ekstrofia vezikaliste mesane tabanı ve trigon gelişmemiştir.",
      "C) Böbrek malrotasyonları üreteropelvik bileşke darlığı ile beraber görülmez.",
      "D) Posterior üretral valv erkek ve kız çocuklarda görülen bir konjenital üretra anomalisidir.",
      "E) Konjenital üreteropelvik darlıkta hidronefroz beklenen bir bulgu değildir."
    ]
  },
  {
    "id": 78,
    "category": "ÜROLOJİ - GÜS Konjenital Anomalileri",
    "question": "Hipospadias ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) Perineal hipospadias ile ambigius genitalya arasında ilişki yoktur.",
      "B) Hipospadias olgularının büyük çoğunluğunu distal (anterior) hipospadiaslar oluşturur.",
      "C) İnmemiş testis ve inguinal herni en sık eşlik eden anomaliler arasında yer alır.",
      "D) Cerrahi onarım sırasında penis, prepisyal ve skrotal cilt serbest greftler kullanılmaktadır.",
      "E) Perineal hipospadiasta interseks durumu araştırılmalıdır."
    ]
  },
  {
    "id": 79,
    "category": "ÜROLOJİ - İnmemiş Testis",
    "question": "İnmemiş testis ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) Retraktil testis bir inmemiş testis türü değildir.",
      "B) İnfertilite ve kanser gelişim riski eşlik edebilir.",
      "C) İnmemiş testisler palpe edilebilen ve palpe edilemeyen şekilde 2 ana gruba ayrılırlar.",
      "D) Tanı ve sınıflamada esas yöntem fizik muayenedir.",
      "E) Ektopik testis bir inmemiş testis türüdür."
    ]
  },
  {
    "id": 80,
    "category": "ÜROLOJİ - Alt ÜS Disfonksiyonu",
    "question": "Aşağıdakilerden hangisi idrarın boşaltılmasıyla ilgili belirtilerden birisi değildir?",
    "options": [
      "A) Noktüri",
      "B) Zayıf idrar akımı",
      "C) Kesintili idrar akımı",
      "D) Terminal damlama",
      "E) İdrara geç başlayabilme"
    ]
  },
  {
    "id": 81,
    "category": "ÜROLOJİ - Alt ÜS Disfonksiyonu",
    "question": "Alt üriner sistem disfonksiyonları ile ilgili doğru tanımlama hangisidir?",
    "options": [
      "A) Kadınlarda vaskülarize olan sağlıklı üretral mukoza ve submukoza kontinansa katkı sağlar.",
      "B) Normal mesane döngüsünün büyük kısmını boşaltım fazı oluşturur.",
      "C) Mesanenin depolama fazında baskın olarak parasempatik etki mevcuttur.",
      "D) Kronik kabızlık ve ağır egzersiz sıkışma tipi inkontinans için birer risk faktörü olarak sayılamaz.",
      "E) İnkontinans hastalarının değerlendirilmesinde üroflowmetrenin tanısal değeri yoktur."
    ]
  },
  {
    "id": 82,
    "category": "ÜROLOJİ - ÜS Taş Hastalığı",
    "question": "Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "A) Struvite taşlarında altta yatan herhangi bir faktör yoktur.",
      "B) Benign prostat hiperplazisi mesane taşı etyopatogenezinde yer alır.",
      "C) Tanı tetkiklerinden olan ultrasonografi çocuklarda ve gebelerde ilk seçenektir.",
      "D) Magnezyum, sitrat, pirofosfatlar taş oluşumunu engelleyen moleküllerdir.",
      "E) Sistin, ürik asit, ksantin, dihidroksi adenin radyolüsent taşlar arasında yer almaktadır."
    ]
  },
  {
    "id": 83,
    "category": "ÜROLOJİ - ÜS Taş Hastalığı",
    "question": "Üreter taşlarının tedavi seçeneklerinden olmayan hangisidir?",
    "options": [
      "A) Perkütan nefrolitotomi",
      "B) Medikal tedavi vererek konservatif yaklaşım",
      "C) ESWL",
      "D) Üreterorenoskopi ile endoskopik taş tedavisi",
      "E) Laparoskopik üreterolitotomi"
    ]
  },
  {
    "id": 84,
    "category": "ÜROLOJİ - Üriner Sistem Acilleri",
    "question": "Aşağıdakilerden hangisi hematüri ile ilgili doğru bir tanımlamadır?",
    "options": [
      "A) Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilir.",
      "B) Ağrısız hematüri sıklıkla patolojik bir durumla bağlı değildir.",
      "C) Üst üriner sistem tümörlerinde hematüri beklenen bir semptom değildir.",
      "D) Yaşlı erkeklerde hematürinin en sık sebebi hematolojik bozukluklardır.",
      "E) Renal ven trombozunda hematüri beklenen bir bulgu değildir."
    ]
  },
  {
    "id": 85,
    "category": "ÜROLOJİ - Erkek Genital Sistem Acilleri",
    "question": "Testis torsiyonları için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "A) Epididimit sanılarak antibiyotik ile tedavi edilir.",
      "B) Ekstravaginal torsiyon doğum öncesi veya doğum sonrası ilk 30 günlük dönemde görülür.",
      "C) İntravaginal torsiyon en sık 10-14 yaş arasında gözlenir.",
      "D) Testis torsiyonunda Phren bulgusu negatifitir.",
      "E) Testis torsiyonunda travmalar predispozan rol oynayabilirler."
    ]
  },
  {
    "id": 86,
    "category": "ÜROLOJİ - Prostat Kanseri",
    "question": "Aşağıdakilerden hangisi prostat kanserinde nüks ve metastazları tespit etmede duyarlılık ve özgüllüğü en yüksek yöntemdir?",
    "options": [
      "A) 68Ga-PSMA PET",
      "B) Multiparametrik Prostat MR",
      "C) Tüm vücut kemik sintigrafisi",
      "D) Bilgisayarlı Tomografi",
      "E) Tüm vücut MR"
    ]
  },
  {
    "id": 87,
    "category": "ÜROLOJİ - Prostat Kanseri",
    "question": "Prostat kanseri ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "A) Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür.",
      "B) Prostat kanserleri sıklıkla osteoklastik kemik metastazı yaparlar.",
      "C) Prostat kanserlerinin en sık semptomu ağrısız hematüridir.",
      "D) Prostat kanserleri için en önemli risk faktörü sigaradır.",
      "E) Orşiektominin prostat kanseri tedavisinde yeri yoktur."
    ]
  },
  {
    "id": 88,
    "category": "ÜROLOJİ - Mesane Tümörleri",
    "question": "Mesane kanserlerinde, tüm evrelerde tedavinin birinci basamağı aşağıdakilerden hangisidir?",
    "options": [
      "A) Tümörlerin transüretral yoldan rezeke edilmesi",
      "B) Radikal sistektomi",
      "C) Pelvik radyoterapi",
      "D) Cisplatin bazlı neo-adjuvan kombinasyon kemoterapisi",
      "E) Uygun antibiyoterapi"
    ]
  },
  {
    "id": 89,
    "category": "ÜROLOJİ - Mesane Tümörleri",
    "question": "Aşağıdakilerden hangisi mesane tümörleri ile ilgili olarak doğru bir tanımlamadır.",
    "options": [
      "A) En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır.",
      "B) Shistosomiasis hematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörü değildir.",
      "C) En sık görülen primer semptomlar dizüri, pollaküri ve urgencydir.",
      "D) IVP mesane tümörlerinin tanısında günümüzde sık kullanılan görüntüleme yöntemlerinden biridir.",
      "E) Tanısal değerlendirmede sistoskopinin yeri yoktur."
    ]
  },
  {
    "id": 90,
    "category": "ÜROLOJİ - Böbrek Tümörleri",
    "question": "Aşağıdakilerden hangisi böbrek tümörleri için doğrudur?",
    "options": [
      "A) Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.",
      "B) Böbrek tümörlerinin cerrahi tedavisinde rutin olarak adrenalektomi yapılır.",
      "C) Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.",
      "D) Nefron Koruyucu cerrahinin günümüzde böbrek tümörlerinin cerrahi tedavisinde yeri yoktur.",
      "E) Wilms tümörü benign karakterli kitlelerdendir."
    ]
  },
  {
    "id": 91,
    "category": "ÜROLOJİ - Böbrek Tümörleri",
    "question": "Hangisi metastatik böbrek tümörlerinin tedavisinde kullanılan ajanlardan değildir?",
    "options": [
      "A) Docetaksel",
      "B) IL-2",
      "C) INF alfa",
      "D) Sunitinib",
      "E) Pazopanib"
    ]
  },
  {
    "id": 92,
    "category": "ÜROLOJİ - Testis Tümörleri",
    "question": "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "A) AFP tüm hastaların %50-70'inde yükselir, seminomda yükselmez.",
      "B) hCG tüm hastaların %40-60'ında yükselir, nonseminomda yükselmez.",
      "C) Serum yarılanma ömrü AFP 3-4 gün, hCG 2-3 gündür.",
      "D) hCG koryokarsinomlarda %70, LDH sadece seminomlarda yükselir.",
      "E) Yolk sac tümörlerinde sadece AFP yükselir."
    ]
  },
  {
    "id": 93,
    "category": "ÜROLOJİ - Erkek İnfertilitesi",
    "question": "Erkekte fertilite potansiyelini olumsuz yönde etkileyebilecek durumların dışında kalan seçeneği bulunuz!",
    "options": [
      "A) Aşırı egzersiz",
      "B) Sigara",
      "C) Alkol",
      "D) Obezite",
      "E) İnmemiş testis öyküsü"
    ]
  },
  {
    "id": 94,
    "category": "ÜROLOJİ - Cinsel İşlev Bozuklukları",
    "question": "Erkekte erektil disfonksiyon varlığında yardım alınabilecek uzmanlık dalları ile ilgili verilenler içinde yanlış ifade içeren seçeneği bulunuz!",
    "options": [
      "A) Madde kullanımı ile erektil disfonksiyon arasında ilişki yoktur.",
      "B) Endokrinolojik patolojiler erektil disfonksiyon nedeni olabilir.",
      "C) Nörolojik patolojilerin erektil fonksiyonu olumsuz yönde etkileyemeyeceği iddia edilemez.",
      "D) Erektil disfonksiyon kardiyolojik patoloji bulgusu olabilir.",
      "E) Erektil disfonksiyonun nedeni psikiyatrik bozukluk olabilir."
    ]
  },
  {
    "id": 95,
    "category": "ÜROLOJİ - İntraskrotal Kitleler",
    "question": "Skrotum içinde yer alan kitlenin intratestiküler olduğu ortaya konulursa akla gelmesi gereken durum nedir?",
    "options": [
      "A) Testis tümörü",
      "B) İnguinal herni",
      "C) Varikosel",
      "D) Hidrosel",
      "E) Spermatik kord kisti"
    ]
  },
  {
    "id": 96,
    "category": "ÜROLOJİ - Pelvik Ağrı",
    "question": "Pelvik ağrı ile ilişkilendirilmiş çekirdek hastalık veya \"klinik problem başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)!",
    "options": [
      "A) Üriner sistem taş hastalığı",
      "B) Üriner sistem enfeksiyonları",
      "C) Akut prostatit",
      "D) Pelvik enflamatuar hastalık",
      "E) Pelvik ağrı sendromu"
    ]
  },
  {
    "id": 97,
    "category": "RADYOLOJİ - Jinekolojik radyoloji",
    "question": "Histerosalpingografi endikasyonları için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "A) Tuba uterinaların değerlendirilmesi",
      "B) Uterus myomlarının lokalizasyonu",
      "C) Vezikovajinal fistül değerlendirilmesi",
      "D) Pelvik taban defektlerinin değerlendirilmesi",
      "E) Adneksiyel torsiyon tanısı"
    ]
  },
  {
    "id": 98,
    "category": "RADYOLOJİ - Obstetrik Radyoloji",
    "question": "Ultrasonografide tubal halka görünümü aşağıdaki patolojilerin hangisinde izlenir?",
    "options": [
      "A) Ektopik gebelik",
      "B) Adneksiyel torsiyon",
      "C) Over kist rüptürü",
      "D) Endometrioma",
      "E) Adenomyozis"
    ]
  },
  {
    "id": 99,
    "category": "RADYOLOJİ - Meme radyolojisi",
    "question": "35 yaşında sağ memede ele gelen kitlesi ve annede meme kanseri öyküsü olan kadına tanısal amaçlı mamografi ve meme ultrasonu yapılmış olup mamografide sağ meme üst dış kadranda 3 cm boyutunda fokal asimetri, meme ultrasonunda da sağ meme yine üst dış kadranda ele gelen lokalizasyonda 25x21 mm boyutunda düzensiz şekil ve kontura sahip, hipoekoik görünümde cilde dik yerleşimli malignite için yüksek şüpheli solid kitle ve her iki memede dağınık yerleşimli multiple 1 cm'den küçük kistler görülmüştür. Raporda kategori 4C olarak değerlendirilen bu olgu için ilk yapılması gereken en doğru öneri hangisidir?",
    "options": [
      "A) Sağ memedeki kitleden tru-cut biyopsi",
      "B) Meme MRG ile ileri değerlendirme",
      "C) Metastaz taraması için sintigrafi ve akciğer grafisi",
      "D) PET-BT",
      "E) Meme muayenesi"
    ]
  },
  {
    "id": 100,
    "category": "RADYOLOJİ - Akut Batın",
    "question": "Direkt batın grafisinde, intestinal perforasyonda, hem bağırsak lümeni hem de bağırsak dışında hava olması nedeniyle bağırsak duvarının görülür hale gelmesine verilen isim nedir?",
    "options": [
      "A) Rigler İşareti",
      "B) Falsiform ligament işareti",
      "C) Ters V işareti",
      "D) Futbol topu işareti",
      "E) Urakus işareti"
    ]
  }
];

// Sayfa yüklendiğinde bu fonksiyon çalışır
document.addEventListener("DOMContentLoaded", () => {
    const quizContainer = document.getElementById("quiz-container");

    // quizData dizisi (yukarıda) doluysa ve içinde veri varsa
    if (quizData && quizData.length > 0) {
        
        // Her bir soru verisi için HTML elementleri oluştur
        quizData.forEach(q => {
            // Soru bloğu için div oluştur
            const questionBlock = document.createElement("div");
            questionBlock.className = "question-block";

            // Soru kategorisi
            const category = document.createElement("div");
            category.className = "question-category";
            category.textContent = q.category;
            questionBlock.appendChild(category);

            // Soru metni (ID ile birlikte)
            const questionText = document.createElement("p");
            questionText.className = "question-text";
            questionText.innerHTML = `<strong>Soru ${q.id}:</strong> ${q.question}`;
            questionBlock.appendChild(questionText);

            // Seçenekler listesi
            const optionsList = document.createElement("ul");
            optionsList.className = "options-list";

            // Her bir seçenek için liste elemanı (li) oluştur
            q.options.forEach(option => {
                const optionItem = document.createElement("li");
                optionItem.className = "option-item";
                optionItem.innerHTML = option;
                optionsList.appendChild(optionItem);
            });

            // Seçenek listesini soru bloğuna ekle
            questionBlock.appendChild(optionsList);
            // Soru bloğunu ana konteynere ekle
            quizContainer.appendChild(questionBlock);
        });
    } else {
        // Veri bulunamazsa hata mesajı göster
        quizContainer.textContent = "Sınav verisi yüklenemedi.";
    }
});
