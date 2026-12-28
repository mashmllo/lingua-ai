type Detail = [symbol: string, label: string, match: RegExp, question: string];
type Scene = {
  name: string;
  goal: string;
  opening: string;
  details: [Detail, Detail];
  reply: string;
  conflict: RegExp;
};

export const scenes: Scene[] = [
  {
    name: "Ordering food",
    goal: "Order a hot tea.",
    opening: "What can I get you?",
    details: [
      ["🍵", "Tea", /\b(tea|chai)\b/i, "Which drink would you like?"],
      ["♨️", "Hot", /\b(hot|warm|steaming)\b/i, "Hot or iced?"],
    ],
    reply: "One hot tea, coming up.",
    conflict: /\b(cold|ice[ds]?|coffee)\b/i,
  },
  {
    name: "Shopping",
    goal: "Find a blue shirt.",
    opening: "What are you looking for?",
    details: [
      [
        "👕",
        "Shirt",
        /\b(shirts?|t[ -]?shirts?|tops?)\b/i,
        "What item do you need?",
      ],
      ["🔵", "Blue", /\b(blue|navy)\b/i, "Which colour?"],
    ],
    reply: "The blue shirts are here.",
    conflict: /\b(red|green|yellow|white|black)\b/i,
  },
  {
    name: "Public transport",
    goal: "Find a bus to the airport.",
    opening: "Where are you going and how?",
    details: [
      ["🚌", "Bus", /\b(bus|coach|shuttle)\b/i, "Which transport do you want?"],
      ["✈️", "Airport", /\b(airport|changi)\b/i, "Where to?"],
    ],
    reply: "The airport bus leaves from this stop.",
    conflict: /\b(train|taxi|mrt|from (the )?airport)\b/i,
  },
  {
    name: "Telephone",
    goal: "Ask for a call back tomorrow.",
    opening: "Can I take a message?",
    details: [
      [
        "☎️",
        "Call back",
        /\b(call|ring|phone|callback)\b/i,
        "What should I do?",
      ],
      ["📅", "Tomorrow", /\b(tomorrow|tmr|tmrw)\b/i, "When should I call?"],
    ],
    reply: "I’ll call you tomorrow.",
    conflict: /\b(today|tonight|yesterday)\b/i,
  },
  {
    name: "Medical appointment",
    goal: "Ask for a morning appointment.",
    opening: "How can the clinic help?",
    details: [
      [
        "📋",
        "Appointment",
        /\b(appointment|appt|slot|visit|booking|book|see the doctor)\b/i,
        "What would you like to arrange?",
      ],
      [
        "🌅",
        "Morning",
        /\b(morning|before lunch|a\.m\.)/i,
        "What time of day works?",
      ],
    ],
    reply: "Let’s look at morning appointments.",
    conflict: /\b(afternoon|evening|cancel)\b/i,
  },
  {
    name: "Social conversation",
    goal: "Invite a friend for lunch on Saturday.",
    opening: "What should we do together?",
    details: [
      ["🍽️", "Lunch", /\b(lunch|midday meal)\b/i, "Which meal?"],
      ["📆", "Saturday", /\bsat(urday)?\b/i, "Which day?"],
    ],
    reply: "Saturday lunch sounds good!",
    conflict: /\b(sunday|friday|dinner|breakfast)\b/i,
  },
  {
    name: "Workplace",
    goal: "Ask for the report by email.",
    opening: "What should I send and how?",
    details: [
      ["📄", "Report", /\b(reports?|write[ -]?up)\b/i, "Which document?"],
      ["📧", "Email", /\be-?mail\b/i, "How should I send it?"],
    ],
    reply: "I’ll email the report.",
    conflict: /\b(print|fax|post)\b/i,
  },
  {
    name: "Daily communication",
    goal: "Ask for a glass of water.",
    opening: "What can I bring you?",
    details: [
      ["🥛", "Glass", /\b(glass|cup|mug)\b/i, "What should I put it in?"],
      ["💧", "Water", /\b(water|h2o)\b/i, "What would you like to drink?"],
    ],
    reply: "Here’s your glass of water.",
    conflict: /\b(juice|coffee|milk|bottle)\b/i,
  },
];

export function respond(scene: Scene, text: string, previous: number[] = []) {
  const words = text.toLowerCase().replaceAll("’", "'");
  if (
    /\b(no|never|not|without|except|instead|wrong|stop|cancel|or|anything but|actually|neither|dont|do not|\w+n't)\b/.test(
      words,
    ) ||
    scene.conflict.test(words)
  )
    return {
      known: [],
      reply: "I’m unsure what you mean. Could you say the request again?",
      complete: false,
    };
  const found = scene.details
    .map((d, i) => (d[2].test(words) ? i : -1))
    .filter((i) => i >= 0);
  const known = [...new Set([...previous, ...found])];
  const missing = scene.details.find((_, i) => !known.includes(i));
  return {
    known,
    reply: !found.length
      ? "I didn’t catch that. Could you try other words or a tile?"
      : missing
        ? missing[3]
        : scene.reply,
    complete: !missing,
  };
}
