export type Locale = "en-SG" | "zh-SG";
type Word = { forms: string[]; sound: string };
type Card = { prompt: string; example: string; cue: string };
type Token = { text: string; locale: Locale | null; concept: string | null };

export interface LanguagePlugin {
  locale: Locale;
  name: string;
  words: Record<string, Word>;
  normalize: (text: string) => string;
  tokenize: (text: string) => Token[];
  phonology: (concept: string) => string;
  exercise: (index: number) => Card;
  evaluate: (tokens: Token[], index: number) => boolean;
  recognition: string[];
  synthesis: string[];
}

export const tasks = [
  { picture: "🍵 ♨️", targets: ["hot", "tea"] },
  { picture: "💧 🧊", targets: ["cold", "water"] },
  { picture: "🚌", targets: ["bus"] },
  { picture: "🍎", targets: ["apple"] },
  { picture: "🍗 🍚", targets: ["chicken", "rice"] },
  { picture: "🚆", targets: ["train"] },
];

const normalize = (value: string) =>
  value.normalize("NFKC").toLowerCase().trim();
const word = (sound: string, ...forms: string[]) => ({ sound, forms });

function plugin(
  locale: Locale,
  name: string,
  words: Record<string, Word>,
  fillers: string[],
  cards: Card[],
  recognition: string[],
  synthesis: string[],
): LanguagePlugin {
  const dictionary = new Map<string, string>();
  for (const filler of fillers) dictionary.set(filler, "");
  for (const [key, w] of Object.entries(words))
    for (const form of w.forms) dictionary.set(form, key);
  const sizes = [...new Set([...dictionary.keys()].map((s) => s.length))].sort(
    (a, b) => b - a,
  );
  return {
    locale,
    name,
    words,
    recognition,
    synthesis,
    normalize,
    phonology: (key) => words[key]?.sound,
    exercise: (index) => cards[index],
    tokenize(value) {
      const text = normalize(value);
      const result: Token[] = [];
      // English input arrives one whole word at a time. Mandarin uses the longest known form first.
      for (let i = 0; i < text.length;) {
        const length =
          locale === "en-SG"
            ? text.length
            : sizes.find(
                (n) =>
                  i + n <= text.length && dictionary.has(text.slice(i, i + n)),
              ) || 1;
        const part = text.slice(i, i + length);
        const concept = dictionary.get(part);
        result.push({
          text: part,
          locale: concept === undefined ? null : locale,
          concept: concept || null,
        });
        i += length;
      }
      return result;
    },
    evaluate: (tokens, index) => matches(tokens, index, [locale]),
  };
}

export const languages: Record<Locale, LanguagePlugin> = {
  "en-SG": plugin(
    "en-SG",
    "Singapore English",
    {
      hot: word("/hɒt/", "hot", "warm"),
      tea: word("/tiː/", "tea"),
      cold: word("/kəʊld/", "cold", "iced", "ice"),
      water: word("/ˈwɔːtə/", "water"),
      bus: word("/bʌs/", "bus"),
      apple: word("/ˈæpəl/", "apple", "apples"),
      chicken: word("/ˈtʃɪkɪn/", "chicken"),
      rice: word("/raɪs/", "rice"),
      train: word("/treɪn/", "train", "mrt"),
    },
    [
      "i",
      "can",
      "have",
      "a",
      "an",
      "the",
      "want",
      "please",
      "one",
      "cup",
      "of",
      "glass",
      "some",
      "is",
      "it",
      "this",
      "would",
      "like",
      "i'd",
      "thanks",
      "lah",
    ],
    [
      {
        prompt: "Ask for hot tea.",
        example: "Hot tea, please.",
        cue: "Name the temperature and the drink.",
      },
      {
        prompt: "Ask for cold water.",
        example: "Cold water, please.",
        cue: "What drink would you like with ice?",
      },
      {
        prompt: "Name this vehicle.",
        example: "Bus",
        cue: "It stops to pick up passengers on the road.",
      },
      {
        prompt: "Name this fruit.",
        example: "Apple",
        cue: "It grows on a tree and has a core.",
      },
      {
        prompt: "Order chicken rice at a hawker centre.",
        example: "Chicken rice, please.",
        cue: "Name the meat and the grain.",
      },
      {
        prompt: "Name this way of getting around Singapore.",
        example: "Train",
        cue: "It runs on tracks.",
      },
    ],
    ["en-SG", "en-US"],
    ["en-SG", "en"],
  ),
  "zh-SG": plugin(
    "zh-SG",
    "Mandarin · 华语",
    {
      hot: word("rè", "热", "熱"),
      tea: word("chá", "茶"),
      cold: word("bīng", "冰", "冷"),
      water: word("shuǐ", "水"),
      bus: word("bā shì", "巴士", "公交车", "公车", "公共汽车", "公共汽車"),
      apple: word("píng guǒ", "苹果", "蘋果"),
      chicken: word("jī", "鸡", "雞"),
      rice: word("fàn", "饭", "飯", "米饭", "米飯"),
      train: word("dì tiě", "地铁", "地鐵", "列车", "火车", "火車"),
    },
    [
      "我",
      "想",
      "要",
      "想要",
      "请",
      "請",
      "给",
      "給",
      "我想要",
      "一杯",
      "一份",
      "一辆",
      "一个",
      "一個",
      "的",
      "是",
      "这",
      "這",
      "谢谢",
      "謝謝",
      "来",
      "搭",
      "可以",
      "吗",
      "嗎",
    ],
    [
      {
        prompt: "请点一杯热茶。",
        example: "我要一杯热茶。",
        cue: "说出温度和饮料。",
      },
      {
        prompt: "请点一杯冰水。",
        example: "我要一杯冰水。",
        cue: "说出温度和饮料。",
      },
      { prompt: "这是什么交通工具？", example: "巴士", cue: "它在路上载客。" },
      {
        prompt: "这是什么水果？",
        example: "苹果",
        cue: "它长在树上，有果核。",
      },
      {
        prompt: "在熟食中心点一份鸡饭。",
        example: "我要一份鸡饭。",
        cue: "说出肉类和主食。",
      },
      {
        prompt: "在新加坡，这是什么交通工具？",
        example: "地铁",
        cue: "它在轨道上行驶。",
      },
    ],
    ["zh-SG", "zh-CN"],
    ["zh-SG", "zh-CN", "zh-Hans"],
  ),
};

function matches(tokens: Token[], index: number, accepted: Locale[]) {
  const expected = tasks[index].targets;
  if (tokens.some((t) => !t.locale || !accepted.includes(t.locale)))
    return false;
  const details = new Set(tokens.map((t) => t.concept).filter(Boolean));
  return (
    details.size === expected.length && expected.every((k) => details.has(k))
  );
}

export function analyse(value: string, index: number) {
  const parts =
    normalize(value).match(
      /\p{Script=Han}+|[a-z]+(?:'[a-z]+)*|[^\s,.!，。！、]/gu,
    ) || [];
  const tokens = parts.flatMap((part) => {
    if (/^\p{Script=Han}/u.test(part)) return languages["zh-SG"].tokenize(part);
    if (/^[a-z]/.test(part)) return languages["en-SG"].tokenize(part);
    return [{ text: part, locale: null, concept: null } as Token];
  });
  const known = new Set(tokens.map((t) => t.locale).filter(Boolean));
  const uncertain = !tokens.length || tokens.some((t) => !t.locale);
  const switches = tokens.filter(
    (t, i) =>
      i > 0 &&
      t.locale &&
      tokens[i - 1].locale &&
      tokens[i - 1].locale !== t.locale,
  ).length;
  return {
    tokens,
    switches,
    uncertain,
    label: uncertain
      ? "Uncertain"
      : known.size > 1
        ? "Possible code-switching"
        : languages[tokens[0].locale].name,
    comparisons: [
      ...Object.values(languages).map((p) => ({
        name: p.name,
        matched: p.evaluate(tokens, index),
      })),
      {
        name: "Both languages",
        matched: matches(tokens, index, ["en-SG", "zh-SG"]),
      },
    ],
  };
}
