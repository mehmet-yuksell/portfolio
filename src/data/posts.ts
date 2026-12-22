import type { Locale, Localized } from "@/lib/i18n";

/**
 * Blog posts. Every post is rendered to static HTML at build time (one page per locale), so adding
 * a post here never adds code that runs per request.
 *
 * Inline text supports `code` and **bold**. Code blocks are shared by both languages.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; code: string }
  | { type: "note"; text: string };

export type PostCategory = "data" | "ai";

export interface Post {
  slug: string;
  category: PostCategory;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  tags: string[];
  title: Localized;
  summary: Localized;
  content: Localized<Block[]>;
}

export const postCategories: PostCategory[] = ["data", "ai"];

const code = (lang: string, source: string): Block => ({ type: "code", lang, code: source.trim() });

/* ------------------------------------------------------------------------------------------------
 * Shared code samples
 * ---------------------------------------------------------------------------------------------- */

const pandasProfile = code(
  "python",
  `
import pandas as pd

df = pd.read_csv("sales.csv")
df.info()
print(df.isna().sum().sort_values(ascending=False))
print(df.duplicated().sum(), "duplicate rows")
`,
);

const pandasTypes = code(
  "python",
  `
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce", dayfirst=True)

# "1.234,50" -> 1234.50
df["price"] = pd.to_numeric(
    df["price"].astype(str)
    .str.replace(".", "", regex=False)
    .str.replace(",", ".", regex=False),
    errors="coerce",
)
`,
);

const pandasCategories = code(
  "python",
  `
df["city"] = df["city"].str.strip().str.title()
df["city"] = df["city"].replace({"Istanbul": "İstanbul", "Izmir": "İzmir"})
`,
);

const pandasMissing = code(
  "python",
  `
df["discount_missing"] = df["discount"].isna()
df["discount"] = df["discount"].fillna(0)
df = df.dropna(subset=["order_date", "price"])
`,
);

const pandasDuplicates = code(
  "python",
  `
df = df.drop_duplicates(subset=["order_id"], keep="first")
`,
);

const pandasFunction = code(
  "python",
  `
def clean(raw: pd.DataFrame) -> pd.DataFrame:
    df = raw.copy()
    # ... the steps above ...
    assert df["order_id"].is_unique
    assert (df["price"] >= 0).all()
    return df
`,
);

const sqlMovingAverage = code(
  "sql",
  `
SELECT
  symbol,
  trade_date,
  close,
  AVG(close) OVER (
    PARTITION BY symbol
    ORDER BY trade_date
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS ma_7
FROM daily_prices;
`,
);

const sqlLag = code(
  "sql",
  `
WITH t AS (
  SELECT
    symbol,
    trade_date,
    close,
    LAG(close) OVER (PARTITION BY symbol ORDER BY trade_date) AS prev_close
  FROM daily_prices
)
SELECT
  symbol,
  trade_date,
  close,
  close - prev_close AS change,
  100.0 * (close - prev_close) / prev_close AS change_pct
FROM t;
`,
);

const sqlRank = code(
  "sql",
  `
SELECT *
FROM (
  SELECT
    symbol,
    trade_date,
    volume,
    RANK() OVER (PARTITION BY trade_date ORDER BY volume DESC) AS volume_rank
  FROM daily_prices
) ranked
WHERE volume_rank <= 3;
`,
);

const leakPipeline = code(
  "python",
  `
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

model = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    LogisticRegression(max_iter=1000),
)

# Every fold refits the whole pipeline on its own training part.
scores = cross_val_score(model, X_train, y_train, cv=5)

model.fit(X_train, y_train)
print(model.score(X_test, y_test))
`,
);

const leakTimeSeries = code(
  "python",
  `
from sklearn.model_selection import TimeSeriesSplit

# Rows must be sorted by time: each fold trains on the past, tests on the future.
cv = TimeSeriesSplit(n_splits=5)
scores = cross_val_score(model, X_sorted, y_sorted, cv=cv)
`,
);

const leakGroups = code(
  "python",
  `
from sklearn.model_selection import GroupKFold

cv = GroupKFold(n_splits=5)
scores = cross_val_score(model, X, y, groups=df["customer_id"], cv=cv)
`,
);

const ragMinimal = code(
  "python",
  `
import numpy as np
from sentence_transformers import SentenceTransformer

encoder = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")

chunks = split_into_chunks(documents, size=300, overlap=50)
chunk_vectors = encoder.encode(chunks, normalize_embeddings=True)


def retrieve(question: str, k: int = 4) -> list[str]:
    q = encoder.encode([question], normalize_embeddings=True)[0]
    scores = chunk_vectors @ q  # cosine similarity: the vectors are normalised
    best = np.argsort(scores)[::-1][:k]
    return [chunks[i] for i in best]


def answer(question: str) -> str:
    sources = "\\n\\n".join(f"[{i + 1}] {c}" for i, c in enumerate(retrieve(question)))
    prompt = (
        "Answer using only the sources below and cite them like [1]. "
        "If the answer is not in the sources, say you don't know.\\n\\n"
        f"Sources:\\n{sources}\\n\\nQuestion: {question}"
    )
    return llm(prompt)
`,
);

const pineRma = code(
  "python",
  `
def rma(series: pd.Series, length: int) -> pd.Series:
    values = series.to_numpy(dtype=float).tolist()
    seed = series.rolling(length).mean().to_numpy().tolist()
    out = [math.nan] * len(values)
    alpha = 1.0 / length
    prev = math.nan
    for i, value in enumerate(values):
        prev = seed[i] if math.isnan(prev) else alpha * value + (1 - alpha) * prev
        out[i] = prev
    return pd.Series(out, index=series.index, dtype=float)
`,
);

const pineCross = code(
  "python",
  `
def crossover(a: pd.Series, b: pd.Series) -> pd.Series:
    return (a > b) & (a.shift(1) <= b.shift(1))
`,
);

const pineState = code(
  "python",
  `
# simplified
for i in range(n):
    if in_position and (close[i] < stop or strong_sell[i]):
        in_position = False
    if buy[i] and not in_position:
        in_position = True
        stop = close[i] - 2 * atr[i]
        signals.append(i)
`,
);

/* ------------------------------------------------------------------------------------------------
 * Posts, newest first
 * ---------------------------------------------------------------------------------------------- */

export const posts: Post[] = [
  {
    slug: "pine-script-to-python",
    category: "data",
    date: "2026-12-22",
    tags: ["Python", "pandas", "Pine Script", "Testing"],
    title: {
      en: "Porting a Pine Script indicator to Python: the details that change the signals",
      tr: "Pine Script göstergesini Python'a taşımak: sinyali değiştiren ayrıntılar",
    },
    summary: {
      en: "Lessons from my BIST 100 dashboard: how averages start, what counts as a cross, missing values, open positions and stock splits.",
      tr: "BIST 100 panelimden notlar: ortalamaların nasıl başladığı, neyin kesişim sayıldığı, eksik değerler, açık pozisyonlar ve hisse bölünmeleri.",
    },
    content: {
      en: [
        {
          type: "p",
          text: "My BIST 100 dashboard gets its signals from two TradingView indicators written in Pine Script. To scan a hundred stocks at once, I needed the same rules in Python. The formulas looked like the easy part. The details below are where a port goes wrong without raising a single error.",
        },
        { type: "h2", text: "The same average, a different start" },
        {
          type: "p",
          text: "RSI, ATR and ADX all use Wilder's smoothing, which Pine calls `ta.rma`. The obvious pandas version is `ewm(alpha=1/length, adjust=False)`. But that starts from the first value, while Pine starts from the simple average of the first `length` values. The results get closer over time, but early bars differ, and a score near a threshold can land on the other side of it.",
        },
        pineRma,
        {
          type: "p",
          text: "The loop runs over plain Python lists on purpose. Reading NumPy values one at a time is noticeably slower, and the scan runs this function several times for each stock.",
        },
        { type: "h2", text: "What counts as a cross" },
        {
          type: "p",
          text: "A crossover means “above now, not above before”. The previous bar needs `<=`, not `<`. If two averages were exactly equal yesterday and one is higher today, Pine counts it as a cross. With a strict comparison, that signal silently disappears.",
        },
        pineCross,
        { type: "h2", text: "Missing values" },
        {
          type: "p",
          text: "In Pine, comparing anything with `na` gives false. Comparisons with NaN in pandas do the same, so most rules carry over. The trap is negation: `~(rsi >= 75)` is **true** when the RSI is missing. Every negated condition needs a second look.",
        },
        { type: "h2", text: "Some rules need memory" },
        {
          type: "p",
          text: "The indicator does not show a second buy while a position is open, and the stop depends on the price and ATR at the moment of entry. Each bar depends on what happened before it, so this part is a small state machine that walks through the bars one by one.",
        },
        pineState,
        { type: "h2", text: "The data is part of the port" },
        {
          type: "p",
          text: "Correct formulas still give wrong signals on different prices. TradingView's default chart adjusts for splits but not for dividends, so the Python side has to use the same kind of price. Yahoo Finance also misses some splits. Borsa İstanbul limits daily moves to about ±10%, so a much larger gap at the open points to a missing split, and the panel repairs it.",
        },
        { type: "h2", text: "How I check it" },
        {
          type: "p",
          text: "The building blocks are tested against values worked out by hand from Pine's definitions. Other tests check the rules: the weights add up to 100, no buy appears in a steady downtrend, and a stop closes the position.",
        },
        {
          type: "note",
          text: "Small differences from TradingView remain. Indicators such as EMA and Supertrend depend on their own past, and the two sources do not always start on the same date. This project is educational and not investment advice.",
        },
      ],
      tr: [
        {
          type: "p",
          text: "BIST 100 panelim sinyallerini Pine Script ile yazılmış iki TradingView göstergesinden alıyor. Yüz hisseyi aynı anda taramak için aynı kurallara Python'da ihtiyacım vardı. Formüller işin kolay kısmı gibi görünüyordu. Aşağıdaki ayrıntılar ise bir aktarımın tek bir hata bile vermeden yanlış çalıştığı yerler.",
        },
        { type: "h2", text: "Aynı ortalama, farklı başlangıç" },
        {
          type: "p",
          text: "RSI, ATR ve ADX, Pine'ın `ta.rma` dediği Wilder düzeltmesini kullanır. pandas'ta akla ilk gelen karşılığı `ewm(alpha=1/length, adjust=False)` olur. Ama bu ilk değerle başlar, Pine ise ilk `length` değerin basit ortalamasıyla. Sonuçlar zamanla yakınlaşır, ama ilk mumlar farklıdır ve eşiğe yakın bir skor öbür tarafa geçebilir.",
        },
        pineRma,
        {
          type: "p",
          text: "Döngü bilerek düz Python listeleri üzerinde dönüyor. NumPy değerlerini tek tek okumak belirgin şekilde daha yavaş ve tarama bu fonksiyonu her hisse için birkaç kez çalıştırıyor.",
        },
        { type: "h2", text: "Kesişim tam olarak nedir" },
        {
          type: "p",
          text: "Yukarı kesişim “şimdi üstünde, önce üstünde değildi” demektir. Önceki mumda `<` değil `<=` gerekir. İki ortalama dün tam eşitse ve biri bugün daha yüksekse Pine bunu kesişim sayar. Katı karşılaştırma kullanırsan o sinyal sessizce kaybolur.",
        },
        pineCross,
        { type: "h2", text: "Eksik değerler" },
        {
          type: "p",
          text: "Pine'da `na` ile yapılan her karşılaştırma yanlış döner. pandas'ta NaN karşılaştırmaları da öyledir, bu yüzden kuralların çoğu olduğu gibi taşınır. Tuzak olumsuzlamada: RSI eksikken `~(rsi >= 75)` **doğru** döner. Olumsuzlanan her koşula ikinci kez bakmak gerekir.",
        },
        { type: "h2", text: "Bazı kurallar hafıza ister" },
        {
          type: "p",
          text: "Gösterge, pozisyon açıkken ikinci bir alım göstermez; stop da giriş anındaki fiyata ve ATR'ye bağlıdır. Her mum kendinden öncekilere bağlı olduğu için bu kısım mumları tek tek gezen küçük bir durum makinesidir.",
        },
        pineState,
        { type: "h2", text: "Veri de aktarımın parçası" },
        {
          type: "p",
          text: "Doğru formüller farklı fiyatlarla yine yanlış sinyal verir. TradingView'in varsayılan grafiği fiyatı bölünmelere göre düzeltir, temettüye göre düzeltmez; Python tarafı da aynı tür fiyatı kullanmalı. Yahoo Finance bazı bölünmeleri de kaçırır. Borsa İstanbul'da günlük hareket yaklaşık ±%10 ile sınırlıdır, bu yüzden açılıştaki çok daha büyük bir boşluk eksik bir bölünmeye işaret eder ve panel bunu onarır.",
        },
        { type: "h2", text: "Nasıl kontrol ediyorum" },
        {
          type: "p",
          text: "Yapı taşları, Pine'ın tanımlarından elle hesaplanmış değerlerle test ediliyor. Diğer testler kuralları kontrol ediyor: ağırlıkların toplamı 100, düzenli bir düşüşte alım sinyali çıkmıyor ve stop pozisyonu kapatıyor.",
        },
        {
          type: "note",
          text: "TradingView ile küçük farklar kalıyor. EMA ve Supertrend gibi göstergeler kendi geçmişine bağlıdır ve iki kaynağın verisi her zaman aynı tarihte başlamaz. Bu eğitim amaçlı bir projedir, yatırım tavsiyesi değildir.",
        },
      ],
    },
  },
  {
    slug: "rag-explained",
    category: "ai",
    date: "2026-11-30",
    tags: ["LLM", "RAG", "Embeddings", "Python"],
    title: {
      en: "RAG explained: letting a language model answer from your own documents",
      tr: "RAG nedir? Dil modelini kendi belgelerinden cevap verdirmek",
    },
    summary: {
      en: "Retrieval-augmented generation in plain terms: chunking, embeddings, vector search and the prompt that ties them together, plus where it usually goes wrong.",
      tr: "Getirme destekli üretimin (RAG) sade bir anlatımı: parçalama, embedding, vektör arama ve hepsini bağlayan prompt. Bir de en sık nerede bozulduğu.",
    },
    content: {
      en: [
        {
          type: "p",
          text: "Large language models know a lot, but they don't know your course notes, your company wiki or last week's report. When they don't know something, they may still produce a confident answer. Retrieval-augmented generation (RAG) addresses both problems: before the model answers, the system finds the relevant passages in your documents and puts them into the prompt.",
        },
        { type: "h2", text: "The pipeline in four steps" },
        {
          type: "ul",
          items: [
            "**Chunk:** split documents into passages of a few hundred words, with a small overlap so a sentence isn't cut off from its context.",
            "**Embed:** turn every chunk into a vector with an embedding model. Passages with similar meaning end up close to each other.",
            "**Retrieve:** embed the user's question the same way and fetch the nearest chunks, typically the top three to five.",
            "**Generate:** send the question and the retrieved chunks to the language model, with an instruction to answer only from them and to cite the chunk it used.",
          ],
        },
        { type: "h2", text: "A minimal version" },
        ragMinimal,
        {
          type: "p",
          text: "`split_into_chunks` and `llm` are placeholders. The first can be a simple word-count splitter, the second any chat model API. The multilingual encoder above handles Turkish and English in the same vector space. For a few thousand chunks a NumPy array is enough; beyond that a vector store such as pgvector, FAISS or Chroma keeps search fast.",
        },
        { type: "h2", text: "Where it usually goes wrong" },
        {
          type: "ul",
          items: [
            "**Bad chunks:** tables split in half, headings separated from their paragraphs. Retrieval can only return what chunking produced.",
            "**Retrieval misses:** the answer exists, but it isn't in the top k. Log the retrieved chunks for every question. Most bad answers are explained there, not in the model.",
            "**Exact terms:** product codes, names and abbreviations are matched poorly by embeddings alone. Combining vector search with keyword search (hybrid search) helps.",
            "**No evaluation:** write 20–30 questions with known answers and rerun them after every change to chunk size, model or prompt.",
          ],
        },
        {
          type: "note",
          text: "RAG reduces made-up answers but doesn't eliminate them. Asking for citations makes every answer checkable, which is the real win.",
        },
      ],
      tr: [
        {
          type: "p",
          text: "Büyük dil modelleri çok şey bilir ama senin ders notlarını, şirketinin iç dokümanlarını ya da geçen haftanın raporunu bilmez. Bilmediği bir konuda da yine kendinden emin bir cevap üretebilir. Getirme destekli üretim (Retrieval-Augmented Generation, RAG) iki soruna birden çözüm getirir: model cevap vermeden önce sistem belgelerindeki ilgili bölümleri bulur ve prompt'a ekler.",
        },
        { type: "h2", text: "Dört adımda akış" },
        {
          type: "ul",
          items: [
            "**Parçala:** belgeleri birkaç yüz kelimelik parçalara böl. Bir cümle bağlamından kopmasın diye parçalar biraz örtüşsün.",
            "**Embedding üret:** her parçayı bir embedding modeliyle vektöre çevir. Anlamca yakın parçalar vektör uzayında da birbirine yakın düşer.",
            "**Getir:** kullanıcının sorusunu aynı şekilde vektöre çevir ve en yakın parçaları, genelde ilk üç ila beşini, getir.",
            "**Üret:** soruyu ve getirilen parçaları dil modeline gönder. Talimat net olsun: yalnızca bu kaynaklardan cevap ver ve hangi parçayı kullandığını belirt.",
          ],
        },
        { type: "h2", text: "En sade hâli" },
        ragMinimal,
        {
          type: "p",
          text: "`split_into_chunks` ve `llm` yer tutucu fonksiyonlar. İlki basit bir kelime sayısına göre bölücü olabilir, ikincisi herhangi bir sohbet modeli API'si. Yukarıdaki çok dilli encoder Türkçe ve İngilizceyi aynı vektör uzayında temsil eder. Birkaç bin parça için bir NumPy dizisi yeterli; daha fazlasında pgvector, FAISS ya da Chroma gibi bir vektör deposu aramayı hızlı tutar.",
        },
        { type: "h2", text: "En sık nerede bozulur?" },
        {
          type: "ul",
          items: [
            "**Kötü parçalama:** ortadan bölünmüş tablolar, paragrafından ayrılmış başlıklar. Getirme adımı ancak parçalamanın ürettiğini bulabilir.",
            "**Kaçan getirme:** cevap belgede var ama ilk k sonuç arasında değil. Her soru için getirilen parçaları logla. Kötü cevapların çoğunun sebebi modelde değil, oradadır.",
            "**Birebir terimler:** ürün kodları, isimler ve kısaltmalar yalnızca embedding ile zayıf eşleşir. Vektör aramayı anahtar kelime aramasıyla birleştirmek (hibrit arama) işe yarar.",
            "**Ölçmemek:** cevabı bilinen 20–30 soruluk bir set yaz ve parça boyutunu, modeli ya da prompt'u her değiştirdiğinde yeniden çalıştır.",
          ],
        },
        {
          type: "note",
          text: "RAG uydurma cevapları azaltır ama sıfırlamaz. Kaynak göstermesini istemek her cevabı kontrol edilebilir yapar; asıl kazanç budur.",
        },
      ],
    },
  },
  {
    slug: "data-leakage",
    category: "ai",
    date: "2026-11-30",
    tags: ["Machine Learning", "scikit-learn", "Model Evaluation"],
    title: {
      en: "Data leakage: when your model sees the answers before the exam",
      tr: "Veri sızıntısı: model sınavdan önce cevap anahtarını görünce",
    },
    summary: {
      en: "Why a model with a near-perfect validation score can fail in production, and the four leaks to check for before trusting any number.",
      tr: "Doğrulamada neredeyse kusursuz skor alan bir model gerçek hayatta neden çuvallar? Bir sayıya güvenmeden önce kontrol edilmesi gereken dört sızıntı.",
    },
    content: {
      en: [
        {
          type: "p",
          text: "A suspiciously good score is usually a bug. One of the most common bugs in machine learning is data leakage: information that won't be available at prediction time sneaks into training, so the model learns a shortcut instead of the real pattern. The validation score looks great, and the model fails the moment it meets new data.",
        },
        { type: "h2", text: "1. Preprocessing before the split" },
        {
          type: "p",
          text: "Fitting a scaler, an imputer or a feature selector on the full dataset lets statistics from the test set flow into training. Split first, then fit every transformation on the training data only. A scikit-learn `Pipeline` makes this the default, including inside cross-validation.",
        },
        leakPipeline,
        { type: "h2", text: "2. Shuffling time series" },
        {
          type: "p",
          text: "If the data has a time order, a random split lets the model train on Friday and be tested on Thursday. Real predictions always look forward, so evaluation should too: train on the past, test on the future.",
        },
        leakTimeSeries,
        { type: "h2", text: "3. Features from the future" },
        {
          type: "p",
          text: "A `refund_date` column in a model that predicts whether an order will be refunded is the answer in disguise. For every feature, ask one question: would I know this value at the moment I make the prediction? A moving average that includes today's closing price is a subtler version of the same mistake when the target is today's close.",
        },
        { type: "h2", text: "4. The same entity on both sides" },
        {
          type: "p",
          text: "When one customer, patient or user has several rows, a random split can put some of them in training and the rest in testing. The model then recognises the person instead of learning the pattern. Split by the entity, so all of its rows land on the same side.",
        },
        leakGroups,
        {
          type: "note",
          text: "A quick test: if one feature alone gives near-perfect accuracy, investigate it before celebrating.",
        },
      ],
      tr: [
        {
          type: "p",
          text: "Şüphe uyandıracak kadar iyi bir skor genellikle bir hatadır. Makine öğrenmesindeki en yaygın hatalardan biri veri sızıntısıdır (data leakage): tahmin anında elde olmayacak bir bilgi eğitime sızar ve model gerçek örüntü yerine bir kestirme öğrenir. Doğrulama skoru harika görünür, model yeni veriyle karşılaştığı anda çuvallar.",
        },
        { type: "h2", text: "1. Bölmeden önce ön işleme" },
        {
          type: "p",
          text: "Ölçekleyiciyi, eksik değer doldurucuyu ya da özellik seçiciyi tüm veri üzerinde fit etmek, test setinin istatistiklerini eğitime taşır. Önce böl, sonra her dönüşümü yalnızca eğitim verisinde fit et. scikit-learn `Pipeline` bunu çapraz doğrulama dahil varsayılan davranış hâline getirir.",
        },
        leakPipeline,
        { type: "h2", text: "2. Zaman serisini karıştırmak" },
        {
          type: "p",
          text: "Verinin zamansal bir sırası varsa rastgele bölme, modelin cumayla eğitilip perşembeyle test edilmesine izin verir. Gerçek tahminler hep ileriye bakar, değerlendirme de öyle olmalı: geçmişle eğit, gelecekle test et.",
        },
        leakTimeSeries,
        { type: "h2", text: "3. Gelecekten gelen özellikler" },
        {
          type: "p",
          text: "Bir siparişin iade edilip edilmeyeceğini tahmin eden modelde `refund_date` sütunu, kılık değiştirmiş cevabın ta kendisidir. Her özellik için tek bir soru sor: tahmini yaptığım anda bu değeri bilir miydim? Hedef bugünün kapanış fiyatıyken bugünün kapanışını içeren bir hareketli ortalama, aynı hatanın daha sinsi bir hâlidir.",
        },
        { type: "h2", text: "4. Aynı kişi iki tarafta" },
        {
          type: "p",
          text: "Bir müşterinin, hastanın ya da kullanıcının birden çok satırı varsa rastgele bölme bunların bir kısmını eğitime, kalanını teste koyabilir. Model örüntüyü öğrenmek yerine kişiyi tanımaya başlar. Bölmeyi varlığa göre yap ki aynı kişinin bütün satırları aynı tarafta kalsın.",
        },
        leakGroups,
        {
          type: "note",
          text: "Hızlı bir test: tek bir özellik tek başına neredeyse kusursuz doğruluk veriyorsa, sevinmeden önce o özelliği incele.",
        },
      ],
    },
  },
  {
    slug: "sql-window-functions",
    category: "data",
    date: "2026-11-30",
    tags: ["SQL", "Window Functions", "Time Series"],
    title: {
      en: "SQL window functions: moving averages without leaving the database",
      tr: "SQL pencere fonksiyonları: veritabanından çıkmadan hareketli ortalama",
    },
    summary: {
      en: "Moving averages, day-over-day change and rankings in a single query, using OVER, PARTITION BY and frame clauses.",
      tr: "OVER, PARTITION BY ve çerçeve tanımlarıyla hareketli ortalama, günlük değişim ve sıralamayı tek sorguda hesaplamak.",
    },
    content: {
      en: [
        {
          type: "p",
          text: "To get a 7-day moving average of daily prices, the first instinct is often to export everything to Python. Window functions let the database do it, often faster and with less code. They compute a value for each row from a set of related rows, its window, without collapsing the rows the way `GROUP BY` does.",
        },
        { type: "h2", text: "The data" },
        {
          type: "p",
          text: "Picture a `daily_prices` table with one row per stock per trading day: `symbol`, `trade_date`, `close` and `volume`.",
        },
        { type: "h2", text: "A moving average" },
        sqlMovingAverage,
        {
          type: "ul",
          items: [
            "`PARTITION BY symbol` restarts the calculation for each stock.",
            '`ORDER BY trade_date` defines what "previous" means.',
            "`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` is the frame: the current row plus the six before it, so seven trading days.",
          ],
        },
        {
          type: "note",
          text: "The first six rows of each stock average fewer than seven values. Drop them, or compute `COUNT(*)` over the same window and keep only the rows where it equals 7.",
        },
        { type: "h2", text: "Day-over-day change with LAG" },
        sqlLag,
        {
          type: "p",
          text: "`LAG` reads a value from the previous row of the window and `LEAD` reads the next one. The first row of each stock gets `NULL`, which is correct: there is no previous day. Writing `100.0` first keeps the percentage from turning into integer division.",
        },
        { type: "h2", text: "Ranking within a group" },
        sqlRank,
        {
          type: "p",
          text: "This returns the three most traded stocks of each day. A window function can't appear in `WHERE`, because `WHERE` is evaluated before it. Wrapping the query in a subquery or a CTE solves that.",
        },
        {
          type: "note",
          text: "These queries run on PostgreSQL, SQL Server, MySQL 8+ and SQLite 3.25+. In pandas the same ideas are `groupby().rolling()`, `shift()` and `rank()`.",
        },
      ],
      tr: [
        {
          type: "p",
          text: "Günlük fiyatların 7 günlük hareketli ortalaması gerektiğinde ilk refleks çoğu zaman her şeyi Python'a aktarmaktır. Pencere fonksiyonları bu işi veritabanına yaptırır; çoğu zaman daha hızlı ve daha az kodla. Her satır için, onunla ilişkili satırlardan oluşan bir kümeye, yani penceresine bakarak bir değer hesaplarlar ve bunu `GROUP BY` gibi satırları birleştirmeden yaparlar.",
        },
        { type: "h2", text: "Veri" },
        {
          type: "p",
          text: "Her hisse ve her işlem günü için bir satır tutan bir `daily_prices` tablosu düşün: `symbol`, `trade_date`, `close` ve `volume`.",
        },
        { type: "h2", text: "Hareketli ortalama" },
        sqlMovingAverage,
        {
          type: "ul",
          items: [
            "`PARTITION BY symbol` hesaplamayı her hisse için baştan başlatır.",
            "`ORDER BY trade_date` “önceki” kavramının neye göre belirleneceğini tanımlar.",
            "`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` çerçevedir: mevcut satır ve ondan önceki altı satır, yani yedi işlem günü.",
          ],
        },
        {
          type: "note",
          text: "Her hissenin ilk altı satırı yediden az değerin ortalamasıdır. Bu satırları at ya da aynı pencere üzerinde `COUNT(*)` hesaplayıp yalnızca 7'ye eşit olanları tut.",
        },
        { type: "h2", text: "LAG ile günlük değişim" },
        sqlLag,
        {
          type: "p",
          text: "`LAG` penceredeki bir önceki satırın değerini, `LEAD` bir sonrakini okur. Her hissenin ilk satırı `NULL` alır ve bu doğrudur: önceki bir gün yoktur. `100.0` ile başlamak yüzdenin tam sayı bölmesine dönüşmesini engeller.",
        },
        { type: "h2", text: "Grup içinde sıralama" },
        sqlRank,
        {
          type: "p",
          text: "Bu sorgu her günün en çok işlem gören üç hissesini döndürür. Pencere fonksiyonu `WHERE` içinde kullanılamaz, çünkü `WHERE` ondan önce değerlendirilir. Sorguyu bir alt sorguya ya da CTE'ye sarmak bunu çözer.",
        },
        {
          type: "note",
          text: "Bu sorgular PostgreSQL, SQL Server, MySQL 8+ ve SQLite 3.25+ üzerinde çalışır. pandas'ta aynı fikirlerin karşılığı `groupby().rolling()`, `shift()` ve `rank()`.",
        },
      ],
    },
  },
  {
    slug: "cleaning-data-with-pandas",
    category: "data",
    date: "2026-11-30",
    tags: ["Python", "pandas", "Data Cleaning"],
    title: {
      en: "Cleaning messy data with pandas: a practical checklist",
      tr: "pandas ile dağınık veriyi temizlemek: pratik bir kontrol listesi",
    },
    summary: {
      en: "Most of an analysis happens before the first chart. A step-by-step checklist for missing values, duplicates, wrong types and inconsistent categories.",
      tr: "Bir analizin büyük kısmı ilk grafikten önce yapılır. Eksik değerler, tekrar eden kayıtlar, yanlış tipler ve tutarsız kategoriler için adım adım bir kontrol listesi.",
    },
    content: {
      en: [
        {
          type: "p",
          text: "Almost every dataset arrives with surprises: empty cells, the same customer typed three different ways, numbers stored as text. A model or a dashboard built on top of that inherits every one of those problems. Cleaning isn't glamorous, but it's where trust in the result comes from.",
        },
        { type: "h2", text: "1. Look before you touch" },
        {
          type: "p",
          text: "Profile the data before fixing anything. `df.info()` shows column types and non-null counts, `df.describe()` summarises numeric columns, and `df.isna().sum()` counts the missing values in each column.",
        },
        pandasProfile,
        { type: "h2", text: "2. Fix the types" },
        {
          type: "p",
          text: 'Dates read as text and prices with a thousands separator are the classic cases. Convert them explicitly and let invalid values become missing with `errors="coerce"`, so you can count them instead of crashing. The example below handles Turkish-formatted numbers such as 1.234,50.',
        },
        pandasTypes,
        { type: "h2", text: "3. Normalise categories" },
        {
          type: "p",
          text: '"Adana", "adana " and "ADANA" are one city to a person and three cities to a computer. Strip whitespace, unify the case, then map the known variants. Watch the Turkish İ: `str.title()` turns "istanbul" into "Istanbul", not "İstanbul".',
        },
        pandasCategories,
        { type: "h2", text: "4. Decide what missing means" },
        {
          type: "p",
          text: 'There is no single right answer for missing values. Dropping rows is fine when only a few are affected and they are missing at random. The median works for skewed numeric columns. Sometimes "missing" is information in itself and deserves its own flag column.',
        },
        pandasMissing,
        { type: "h2", text: "5. Remove duplicates deliberately" },
        {
          type: "p",
          text: "Decide which columns define a duplicate. Two rows with the same order ID are almost certainly a double import. Two orders from the same customer on the same day might be perfectly real.",
        },
        pandasDuplicates,
        { type: "h2", text: "6. Turn it into a function" },
        {
          type: "p",
          text: "Cleaning done by hand in a notebook is hard to repeat. Put the steps into one function that takes the raw frame and returns a clean one. A few `assert` checks then make the next import that breaks an assumption fail loudly instead of silently.",
        },
        pandasFunction,
        {
          type: "note",
          text: "The goal isn't a perfect dataset. It's a dataset whose imperfections you know and have written down.",
        },
      ],
      tr: [
        {
          type: "p",
          text: "Neredeyse her veri seti sürprizlerle gelir: boş hücreler, üç farklı şekilde yazılmış aynı müşteri, metin olarak saklanmış sayılar. Bunun üzerine kurulan bir model ya da dashboard bu sorunların hepsini miras alır. Veri temizliği göz alıcı bir iş değil ama sonuca duyulan güven tam olarak buradan gelir.",
        },
        { type: "h2", text: "1. Dokunmadan önce bak" },
        {
          type: "p",
          text: "Bir şeyi düzeltmeden önce veriyi tanı. `df.info()` sütun tiplerini ve dolu değer sayılarını, `df.describe()` sayısal sütunların özetini, `df.isna().sum()` ise her sütundaki eksik değer sayısını gösterir.",
        },
        pandasProfile,
        { type: "h2", text: "2. Tipleri düzelt" },
        {
          type: "p",
          text: 'Metin olarak okunmuş tarihler ve binlik ayırıcılı fiyatlar klasik örneklerdir. Bunları açıkça dönüştür ve geçersiz değerlerin `errors="coerce"` ile eksik değere dönüşmesine izin ver; böylece program çökmek yerine onları sayabilirsin. Aşağıdaki örnek 1.234,50 gibi Türkçe biçimli sayıları çevirir.',
        },
        pandasTypes,
        { type: "h2", text: "3. Kategorileri standartlaştır" },
        {
          type: "p",
          text: "“Adana”, “adana ” ve “ADANA” bir insan için tek şehir, bilgisayar için üç ayrı şehirdir. Boşlukları kırp, harf büyüklüğünü eşitle, sonra bilinen varyantları eşle. Türkçe İ harfine dikkat: `str.title()` “istanbul” değerini “İstanbul” değil “Istanbul” yapar.",
        },
        pandasCategories,
        { type: "h2", text: "4. Eksik değerin ne anlama geldiğine karar ver" },
        {
          type: "p",
          text: "Eksik değerler için tek bir doğru cevap yok. Etkilenen satır azsa ve eksiklik rastgeleyse satırları silmek sorun olmaz. Çarpık dağılımlı sayısal sütunlarda medyan iyi çalışır. Bazen de “eksik” olmanın kendisi bir bilgidir ve ayrı bir işaret sütununu hak eder.",
        },
        pandasMissing,
        { type: "h2", text: "5. Tekrarları bilinçli sil" },
        {
          type: "p",
          text: "Hangi sütunların bir kaydı tekrar yaptığına karar ver. Aynı sipariş numarasına sahip iki satır neredeyse kesin olarak çift aktarımdır. Aynı müşterinin aynı gün verdiği iki sipariş ise tamamen gerçek olabilir.",
        },
        pandasDuplicates,
        { type: "h2", text: "6. Bir fonksiyona dönüştür" },
        {
          type: "p",
          text: "Notebook'ta elle yapılan temizlik zor tekrarlanır. Adımları ham tabloyu alıp temiz tabloyu döndüren tek bir fonksiyona koy. Birkaç `assert` kontrolü de bir varsayımı bozan bir sonraki veri aktarımının sessizce değil, yüksek sesle hata vermesini sağlar.",
        },
        pandasFunction,
        {
          type: "note",
          text: "Amaç kusursuz bir veri seti değil. Amaç, kusurlarını bildiğin ve yazıya döktüğün bir veri seti.",
        },
      ],
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Rough reading time in minutes (about 200 words per minute, code counted at half weight). */
export function readingTime(post: Post, locale: Locale): number {
  let words = 0;
  for (const block of post.content[locale]) {
    if (block.type === "ul") words += block.items.join(" ").split(/\s+/).length;
    else if (block.type === "code") words += block.code.split(/\s+/).length / 2;
    else words += block.text.split(/\s+/).length;
  }
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
