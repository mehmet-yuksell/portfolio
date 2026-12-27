import type { Localized } from "@/lib/i18n";
import type { Block } from "./posts";
import type { ProjectSlug } from "./projects";

/**
 * The case study shown on each project's own page. Typed by slug, so a project without one is a
 * type error. Inline text supports `code` and **bold**, like blog posts.
 */
export const projectDetails: Record<ProjectSlug, Localized<Block[]>> = {
  sentinelscope: {
    en: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "A first look at a website's security usually means several separate tools: one for certificates, one for headers, one for DNS and email records. SentinelScope combines that first look in a single passive scan of a website, domain or IP address, and explains the result.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ul",
        items: [
          "A ten-stage pipeline runs in order: target validation, DNS, email security, IP intelligence, TLS, HTTP headers, technology detection, domain registration, threat intelligence and the risk engine.",
          "Each stage reports to the browser over **Server-Sent Events** when it really finishes. The progress bar is not a timer.",
          "The risk score is a weighted average of eight factors. Each finding carries its severity, the evidence and a concrete fix.",
          "Results are stored by an unguessable ID, in a JSON file or in Redis, so a report can be shared by link.",
        ],
      },
      { type: "h2", text: "The hard parts" },
      {
        type: "p",
        text: "**Unknown is not safe.** If a lookup fails or an API key is missing, that factor is excluded and the remaining weights are rebalanced. If nothing could be measured, the result is “Insufficient Data” instead of a score.",
      },
      {
        type: "p",
        text: "**A server that visits any address it is given can be abused.** An attacker could point it at an internal network (SSRF). Every connection to the target, including each redirect, is resolved, checked against private and reserved address ranges, and pinned to the validated IP. Pinning also closes the DNS rebinding gap between the check and the connection.",
      },
      { type: "h2", text: "Result" },
      {
        type: "p",
        text: "The tool is live and open source under the MIT license. CI fails if line coverage of the API routes and services drops below 90%, and no test depends on live network access.",
      },
      {
        type: "note",
        text: "Known limits: TLS analysis is a single handshake, not a full cipher audit. DKIM is not checked, because its selectors cannot be discovered from DNS.",
      },
    ],
    tr: [
      { type: "h2", text: "Problem" },
      {
        type: "p",
        text: "Bir sitenin güvenliğine ilk bakış genelde birkaç ayrı araç ister: sertifika için biri, başlıklar için biri, DNS ve e-posta kayıtları için başka biri. SentinelScope bu ilk bakışı bir site, domain ya da IP için tek bir pasif taramada birleştirir ve sonucu açıklar.",
      },
      { type: "h2", text: "Nasıl çalışıyor" },
      {
        type: "ul",
        items: [
          "On aşama sırayla çalışır: hedef doğrulama, DNS, e-posta güvenliği, IP bilgisi, TLS, HTTP başlıkları, teknoloji tespiti, domain kaydı, tehdit istihbaratı ve risk motoru.",
          "Her aşama gerçekten bittiğinde **Server-Sent Events** ile tarayıcıya bildirilir. İlerleme çubuğu bir zamanlayıcı değildir.",
          "Risk skoru sekiz faktörün ağırlıklı ortalamasıdır. Her bulguda önem derecesi, kanıt ve somut bir çözüm yer alır.",
          "Sonuçlar tahmin edilemeyen bir kimlikle JSON dosyasında ya da Redis'te saklanır; böylece rapor linkle paylaşılabilir.",
        ],
      },
      { type: "h2", text: "Zor kısımlar" },
      {
        type: "p",
        text: "**Bilinmeyen, güvenli demek değildir.** Bir sorgu başarısız olursa ya da API anahtarı yoksa o faktör hesaba katılmaz ve kalan ağırlıklar yeniden dengelenir. Hiçbir şey ölçülemediyse skor yerine “Yetersiz Veri” sonucu verilir.",
      },
      {
        type: "p",
        text: "**Verilen her adrese giden bir sunucu kötüye kullanılabilir.** Saldırgan onu iç ağa yönlendirebilir (SSRF). Bu yüzden hedefe yapılan her bağlantı, yönlendirmeler dahil, önce çözümlenir, özel ve ayrılmış adres aralıklarına karşı kontrol edilir ve doğrulanan IP'ye sabitlenir. Sabitleme, kontrol ile bağlantı arasındaki DNS rebinding açığını da kapatır.",
      },
      { type: "h2", text: "Sonuç" },
      {
        type: "p",
        text: "Araç yayında ve MIT lisansıyla açık kaynak. API rotaları ve servislerin satır kapsamı %90'ın altına düşerse CI hata verir; hiçbir test canlı ağ erişimine bağlı değildir.",
      },
      {
        type: "note",
        text: "Bilinen sınırlar: TLS analizi tek bir el sıkışmadır, tam bir şifre takımı denetimi değildir. DKIM kontrol edilmez, çünkü seçicileri DNS'ten bulunamaz.",
      },
    ],
  },

  "bist-100-technical-analysis": {
    en: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Two TradingView indicators written in Pine Script give buy, sell and stop signals, but only for the chart that is open. This dashboard applies the same rules to every BIST 100 stock, on daily and weekly bars, and lists the results in one place.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ul",
        items: [
          "Prices come from Yahoo Finance and are cached by market hours: every 15 minutes during the session, and until the next opening outside it.",
          "All indicators, such as EMA, RSI, MACD, Supertrend and ADX, are written from scratch with pandas and NumPy.",
          "The buy score is a 0–100 weighted average of seven components. A small state machine tracks the open position, so a second buy cannot appear while one is open.",
          "The dashboard also has a watchlist kept in the browser, stock comparison and a simple backtest.",
        ],
      },
      { type: "h2", text: "The hard parts" },
      {
        type: "p",
        text: "**Same name, different number.** Pine's smoothing starts from a simple average, while a plain pandas `ewm` starts from the first value. Small differences like this change signals, so each building block follows TradingView's reference definition and is tested against hand-calculated values.",
      },
      {
        type: "p",
        text: "**Imperfect data.** Yahoo sometimes misses a stock split, which looks like a crash. Opening gaps larger than the exchange's ±10% price limit allows are detected and repaired. If Yahoo fails, the last good data is shown with a warning.",
      },
      {
        type: "p",
        text: "**No look-ahead in the backtest.** A signal forms at one day's close and the trade happens at the next day's open.",
      },
      { type: "h2", text: "Result" },
      {
        type: "p",
        text: "The dashboard is live and works on phones and desktops. The indicators, data repair and signal lists are covered by pytest tests that run in CI.",
      },
      {
        type: "note",
        text: "This is an educational project, not investment advice. Prices are delayed, and signals can differ slightly from TradingView because the price history starts at a different date. The demo may need a moment to wake up if nobody has used it for a while.",
      },
    ],
    tr: [
      { type: "h2", text: "Problem" },
      {
        type: "p",
        text: "Pine Script ile yazılmış iki TradingView göstergesi alım, satış ve stop sinyali veriyor, ama yalnızca açık olan grafik için. Bu panel aynı kuralları günlük ve haftalık mumlarla tüm BIST 100 hisselerine uygular ve sonuçları tek yerde listeler.",
      },
      { type: "h2", text: "Nasıl çalışıyor" },
      {
        type: "ul",
        items: [
          "Fiyatlar Yahoo Finance'ten gelir ve piyasa saatine göre önbelleğe alınır: seansta 15 dakikada bir, seans dışında bir sonraki açılışa kadar.",
          "EMA, RSI, MACD, Supertrend ve ADX gibi tüm göstergeler pandas ve NumPy ile sıfırdan yazıldı.",
          "Alım skoru yedi bileşenin 0-100 arası ağırlıklı ortalamasıdır. Küçük bir durum makinesi açık pozisyonu izler; pozisyon açıkken ikinci bir alım sinyali çıkmaz.",
          "Panelde ayrıca tarayıcıda saklanan bir takip listesi, hisse karşılaştırma ve basit bir backtest var.",
        ],
      },
      { type: "h2", text: "Zor kısımlar" },
      {
        type: "p",
        text: "**Aynı isim, farklı sayı.** Pine'ın düzeltmesi basit ortalamayla başlar, düz bir pandas `ewm` ise ilk değerle. Bu tür küçük farklar sinyalleri değiştirir. Bu yüzden her yapı taşı TradingView'in referans tanımını izler ve elle hesaplanmış değerlerle test edilir.",
      },
      {
        type: "p",
        text: "**Kusurlu veri.** Yahoo bazen bir hisse bölünmesini kaçırır ve bu, sert bir düşüş gibi görünür. Borsanın ±%10 fiyat limitinin izin vermeyeceği açılış boşlukları tespit edilip onarılır. Yahoo hata verirse son başarılı veri bir uyarıyla gösterilir.",
      },
      {
        type: "p",
        text: "**Backtest geleceğe bakmaz.** Sinyal bir günün kapanışında oluşur, işlem ertesi günün açılışında yapılır.",
      },
      { type: "h2", text: "Sonuç" },
      {
        type: "p",
        text: "Panel yayında; telefonda ve masaüstünde çalışıyor. Göstergeler, veri onarımı ve sinyal listeleri CI'da çalışan pytest testleriyle doğrulanıyor.",
      },
      {
        type: "note",
        text: "Eğitim amaçlı bir projedir, yatırım tavsiyesi değildir. Fiyatlar gecikmelidir ve fiyat geçmişi farklı bir tarihte başladığı için sinyaller TradingView'den biraz farklı olabilir. Demo bir süredir kullanılmadıysa açılması biraz zaman alabilir.",
      },
    ],
  },

  "sp500-pullback-scanner": {
    en: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Finding stocks that have fallen is easy. Knowing how often buying after such a fall made money, and how often it lost money, is harder. This dashboard scans the S&P 500 after every market close, gives a 0–100 score to stocks that pulled back sharply within an uptrend, and shows the past results of similar scores, losses included.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ul",
        items: [
          "A **GitHub Actions** job runs on weekdays after the US close. It downloads prices for about 500 stocks from Yahoo Finance, scores them and writes the result to a separate branch. A second run the same evening is the backup of the first.",
          "Filters come first: the close must be at least 5% above the 200-day average, and stocks that gapped down sharply at the open or had an unusual one-day fall are left out. The score is the sum of six measures, such as the 2-day RSI and the 5-day fall.",
          "The rule buys at the next day's open. It sells at the open after the price closes above its 5-day average, and on the tenth day at the latest.",
          "The **Streamlit** app only reads the finished result, so it does not download 500 stocks for every visitor. It also has a candlestick chart for each stock, a watchlist kept in the browser and a live scorecard.",
        ],
      },
      { type: "h2", text: "The hard parts" },
      {
        type: "p",
        text: "**Testing without hindsight.** If past years are tested with today's S&P 500 list, the companies that went bankrupt or left the index disappear, and the results look better than they were. The backtest uses the companies that were in the index on each day. The rule was chosen on 2005–2020 data, frozen, and then tested once on 2021–2026.",
      },
      {
        type: "p",
        text: "**A price that looks final but is not.** During the session, Yahoo returns the current price in the place of the close. A close counts as final only if the price was requested after the market had closed. Before that, the score is marked as an early signal and is not recorded.",
      },
      {
        type: "p",
        text: "**A record that stays as it was written.** Each day's candidates are saved before the next open, when the trade would start. If a past row was changed or deleted, the job stops without publishing. A missed day is not filled in later; it stays visible as a gap.",
      },
      { type: "h2", text: "Result" },
      {
        type: "p",
        text: "In the 2021–2026 test, stocks that scored 60 or more gave 4,262 trades. 67.4% of them closed with a profit and 32.6% with a loss, and the average result per trade was +0.75% after a 0.2% cost. More than half of that came from the market itself: on the same days, all S&P 500 stocks averaged +0.41% under the same exit rule.",
      },
      {
        type: "p",
        text: "As a portfolio of up to 10 stocks, the rule did **not** beat simply holding SPY, an S&P 500 fund, in the same years: about 7.5% a year against 13.9%. The dashboard states this openly. The live scorecard started on 24 December 2026, and pytest tests run on every push.",
      },
      {
        type: "note",
        text: "This is an educational project, not investment advice. Past results do not predict future ones, and any trade can lose money. Prices can be delayed or wrong. The interface is in Turkish, and the demo may need a moment to wake up if nobody has used it for a while.",
      },
    ],
    tr: [
      { type: "h2", text: "Problem" },
      {
        type: "p",
        text: "Düşen hisseleri bulmak kolaydır. Böyle bir düşüşten sonra alım yapmanın ne sıklıkta kazandırdığını, ne sıklıkta kaybettirdiğini bilmek daha zordur. Bu panel her işlem gününün kapanışından sonra S&P 500'ü tarar, yükseliş trendindeyken sert geri çekilen hisselere 0-100 arası skor verir ve benzer skorların geçmiş sonucunu zararlarıyla birlikte gösterir.",
      },
      { type: "h2", text: "Nasıl çalışıyor" },
      {
        type: "ul",
        items: [
          "**GitHub Actions** işi hafta içi ABD kapanışından sonra çalışır. Yaklaşık 500 hissenin fiyatını Yahoo Finance'ten indirir, skorları hesaplar ve sonucu ayrı bir dala yazar. Aynı akşamki ikinci çalışma ilkinin yedeğidir.",
          "Önce süzgeçler uygulanır: kapanış 200 günlük ortalamanın en az %5 üstünde olmalıdır; açılışta sert bir boşlukla düşen ya da bir günde olağan dışı düşen hisseler elenir. Skor, 2 günlük RSI ve 5 günlük düşüş gibi altı ölçünün toplamıdır.",
          "Kurala göre alış, ertesi günün açılışında yapılır. Satış, fiyat 5 günlük ortalamanın üstünde kapandığında bir sonraki açılışta, en geç onuncu gündedir.",
          "**Streamlit** uygulaması yalnızca hazır sonucu okur; her ziyaretçi için 500 hisse indirmez. Her hisse için mum grafiği, tarayıcıda saklanan bir takip listesi ve canlı karne de var.",
        ],
      },
      { type: "h2", text: "Zor kısımlar" },
      {
        type: "p",
        text: "**Geçmişi bugünün bilgisiyle sınamamak.** Geçmiş yıllar bugünün S&P 500 listesiyle test edilirse batan ve endeksten çıkan şirketler kaybolur, sonuçlar olduğundan iyi görünür. Bu yüzden testte her gün için o gün endekste olan şirketler kullanıldı. Kural 2005-2020 verisiyle seçildi, donduruldu ve 2021-2026'da bir kez sınandı.",
      },
      {
        type: "p",
        text: "**Kesin görünen ama kesin olmayan fiyat.** Yahoo, seans sürerken kapanışın yerinde o anki fiyatı verir. Bir kapanış ancak fiyat piyasa kapandıktan sonra istendiyse kesin sayılır. Öncesinde skor “Ön sinyal” diye işaretlenir ve kaydedilmez.",
      },
      {
        type: "p",
        text: "**Yazıldığı gibi kalan kayıt.** Her günün adayları, işlemin başlayacağı ertesi açılıştan önce kaydedilir. Eski bir satır değişmiş ya da silinmişse iş, sonucu yayınlamadan durur. Kaçan gün sonradan doldurulmaz, boşluk olarak görünür.",
      },
      { type: "h2", text: "Sonuç" },
      {
        type: "p",
        text: "2021-2026 testinde skoru 60 ve üstü olan hisselerde 4.262 işlem oluştu. Bunların %67,4'ü kârla, %32,6'sı zararla kapandı; işlem başına ortalama sonuç, %0,2 maliyet düşüldükten sonra +%0,75 oldu. Bunun yarısından fazlası piyasanın kendisinden geldi: aynı günlerde tüm S&P 500 hisselerinin aynı çıkış kuralıyla ortalaması +%0,41'di.",
      },
      {
        type: "p",
        text: "Kural, en fazla 10 hisselik bir portföy olarak aynı yıllarda SPY'yi (S&P 500 fonu) alıp tutmayı **geçmedi**: yılda yaklaşık %7,5'e karşı %13,9. Panel bunu açıkça yazar. Canlı karne 24 Aralık 2026'da başladı; pytest testleri her push'ta çalışıyor.",
      },
      {
        type: "note",
        text: "Eğitim amaçlı bir projedir, yatırım tavsiyesi değildir. Geçmiş sonuçlar geleceği göstermez ve her işlem zararla kapanabilir. Fiyatlar gecikmeli ya da hatalı olabilir. Demo bir süredir kullanılmadıysa açılması biraz zaman alabilir.",
      },
    ],
  },

  mombykind: {
    en: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Childhood vaccines follow a long calendar, and dates get postponed. This module gives parents one place to see what is done, what is coming up and what is overdue, with reminders on their phone. It was built as a separate project so it can later be added to the main Mombykind platform.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ul",
        items: [
          "A **NestJS** API stores vaccination records in **PostgreSQL** and works out the status of each one: completed, upcoming or overdue.",
          "A **Flutter** app shows the agenda and lets parents postpone a vaccine or mark it as done.",
          "A mapping service picks the recommended schedule by country. Sample schedules for Turkey and the US are included.",
          "Docker Compose starts the database and the API together, and Swagger documents the endpoints.",
        ],
      },
      { type: "h2", text: "The hard parts" },
      {
        type: "p",
        text: "**Reminders that work offline.** Alarms are scheduled on the device, one day before the vaccination date. When a date changes, a single function cancels the old alarm before setting the new one, so parents are not reminded of a date that no longer applies.",
      },
      {
        type: "p",
        text: "**Health data and roles.** Only the mother and father roles can read or change records. The API rejects requests from the caregiver role with a 403, so the rule does not depend on the app's screens.",
      },
      {
        type: "p",
        text: "**Ready to plug in.** Login belongs to the main platform, so this module uses a mock login layer. Replacing it with the real one does not require changing the role checks.",
      },
      { type: "h2", text: "Result" },
      {
        type: "p",
        text: "The module runs on its own, with an API, a mobile app, a Postman collection and a written test scenario for the team that will integrate it.",
      },
      {
        type: "note",
        text: "The LOINC / SNOMED-CT codes and schedules are samples. They must be checked against official sources before any clinical use.",
      },
    ],
    tr: [
      { type: "h2", text: "Problem" },
      {
        type: "p",
        text: "Çocukluk aşıları uzun bir takvime yayılır ve tarihler ertelenebilir. Bu modül ebeveynlere yapılan, yaklaşan ve geciken aşıları tek yerde gösterir ve telefonda hatırlatır. Daha sonra ana Mombykind platformuna eklenebilmesi için ayrı bir proje olarak geliştirildi.",
      },
      { type: "h2", text: "Nasıl çalışıyor" },
      {
        type: "ul",
        items: [
          "**NestJS** API'si aşı kayıtlarını **PostgreSQL**'de tutar ve her birinin durumunu hesaplar: tamamlandı, yaklaşıyor ya da gecikti.",
          "**Flutter** uygulaması ajandayı gösterir; ebeveyn bir aşıyı erteleyebilir ya da yapıldı olarak işaretleyebilir.",
          "Bir haritalama servisi önerilen takvimi ülkeye göre seçer. Türkiye ve ABD için örnek takvimler var.",
          "Docker Compose veritabanını ve API'yi birlikte başlatır, Swagger uç noktaları belgeler.",
        ],
      },
      { type: "h2", text: "Zor kısımlar" },
      {
        type: "p",
        text: "**İnternetsiz çalışan hatırlatma.** Alarmlar cihazda, aşı tarihinden bir gün öncesine kurulur. Tarih değişince tek bir fonksiyon yenisini kurmadan önce eski alarmı iptal eder; böylece ebeveyne geçersiz bir tarih hatırlatılmaz.",
      },
      {
        type: "p",
        text: "**Sağlık verisi ve roller.** Kayıtları yalnızca anne ve baba rolleri görebilir ve değiştirebilir. Bakıcı rolünden gelen istekleri API 403 ile reddeder; yani kural uygulamanın ekranlarına bağlı değildir.",
      },
      {
        type: "p",
        text: "**Entegrasyona hazır.** Giriş işlemi ana platforma ait olduğu için modül sahte bir giriş katmanı kullanır. Bu katman gerçeğiyle değiştirildiğinde rol kontrollerini değiştirmek gerekmez.",
      },
      { type: "h2", text: "Sonuç" },
      {
        type: "p",
        text: "Modül tek başına çalışıyor: API, mobil uygulama, Postman koleksiyonu ve entegrasyonu yapacak ekip için yazılı bir test senaryosu içeriyor.",
      },
      {
        type: "note",
        text: "LOINC / SNOMED-CT kodları ve takvimler örnektir. Klinik kullanımdan önce resmî kaynaklarla doğrulanmalıdır.",
      },
    ],
  },

  "cozy-sort": {
    en: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Sorting puzzles need a lot of levels, and a randomly mixed level can turn out to be impossible. In a relaxing game, getting stuck on a level with no solution is the worst thing that can happen. So every level has to be proven solvable before a player sees it.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ul",
        items: [
          "The generator starts from a **solved** level and mixes it by applying moves in reverse.",
          "Those moves, played backwards, form a solution. The real game engine replays it to confirm that it works. If it fails, the generator tries again with another seed.",
          "Levels come from a seeded random generator, so the same level number always gives the same puzzle. The daily puzzle uses the date as its seed, so everyone gets the same one.",
          "The game rules are plain TypeScript, separate from the **Phaser** scenes, so they can be tested without a screen.",
        ],
      },
      { type: "h2", text: "The hard parts" },
      {
        type: "p",
        text: "**A fair target for three stars.** A breadth-first search looks for the shortest solution. On big levels it can run out of its search budget, so the target falls back to the length of the verified solution. Three stars stay reachable either way.",
      },
      {
        type: "p",
        text: "**Obstacles that never break a level.** Locked containers are added only when the known solution still works with them. Otherwise the level is kept without the lock.",
      },
      { type: "h2", text: "Result" },
      {
        type: "p",
        text: "The game ships with 500 levels and runs in the browser. The same code is packaged for Android with Capacitor. An automated test generates all 500 levels and checks that each one can be solved.",
      },
    ],
    tr: [
      { type: "h2", text: "Problem" },
      {
        type: "p",
        text: "Sıralama bulmacaları çok sayıda seviye ister ve rastgele karıştırılmış bir seviye çözümsüz çıkabilir. Rahatlatıcı bir oyunda olabilecek en kötü şey, çözümü olmayan bir seviyede takılmaktır. Bu yüzden her seviyenin oyuncuya gelmeden önce çözülebilir olduğu kanıtlanmalı.",
      },
      { type: "h2", text: "Nasıl çalışıyor" },
      {
        type: "ul",
        items: [
          "Üretici **çözülmüş** bir seviyeden başlar ve hamleleri tersten uygulayarak karıştırır.",
          "Bu hamleler geriye doğru oynandığında bir çözüm oluşturur. Gerçek oyun motoru bu çözümü oynatıp doğrular; başarısız olursa üretici başka bir tohumla yeniden dener.",
          "Seviyeler tohumlu bir rastgele üreticiden gelir; aynı seviye numarası hep aynı bulmacayı verir. Günlük bulmaca tarihi tohum olarak kullanır, yani herkes aynı bulmacayı çözer.",
          "Oyun kuralları **Phaser** sahnelerinden ayrı, sade TypeScript kodudur; bu yüzden ekran olmadan test edilebilir.",
        ],
      },
      { type: "h2", text: "Zor kısımlar" },
      {
        type: "p",
        text: "**Üç yıldız için adil bir hedef.** Genişlik öncelikli arama (BFS) en kısa çözümü arar. Büyük seviyelerde arama bütçesi yetmeyebilir; o zaman hedef olarak doğrulanmış çözümün uzunluğu kullanılır. İki durumda da üç yıldıza ulaşılabilir.",
      },
      {
        type: "p",
        text: "**Seviyeyi asla bozmayan engeller.** Kilitli kaplar yalnızca bilinen çözüm onlarla da çalışıyorsa eklenir. Çalışmıyorsa seviye kilitsiz kalır.",
      },
      { type: "h2", text: "Sonuç" },
      {
        type: "p",
        text: "Oyun 500 seviyeyle geliyor ve tarayıcıda çalışıyor. Aynı kod Capacitor ile Android için paketleniyor. Otomatik bir test 500 seviyenin tamamını üretip her birinin çözülebildiğini kontrol ediyor.",
      },
    ],
  },
};
