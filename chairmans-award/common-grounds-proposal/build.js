// One-page proposal: Common Grounds by 3C
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType,
  AlignmentType, BorderStyle, LevelFormat, TableLayoutType,
} = require("docx");

const [, , OUT, LOGO] = process.argv;
const RED = "D3332B", INK = "111111", MUTE = "555555", TINT = "F6E3E1", GREY = "F2F2F2";
const FONT = "Arial", SZ = 22; // 10pt body (half-points)

const r = (text, o = {}) => new TextRun({ text, font: FONT, size: SZ, color: INK, ...o });
const p = (runs, o = {}) => new Paragraph({ children: Array.isArray(runs) ? runs : [r(runs)], spacing: { after: 60 }, ...o });
const h = (text) => new Paragraph({
  children: [new TextRun({ text: text.toUpperCase(), font: FONT, size: 21, bold: true, color: RED })],
  spacing: { before: 140, after: 50 }, keepNext: true,
});
const bullet = (runs) => new Paragraph({ children: runs, numbering: { reference: "b", level: 0 }, spacing: { after: 30 } });

const W = 10466; // A4 width 11906 - 2*720 margins
const cell = (children, w, fill, o = {}) => new TableCell({
  children, width: { size: w, type: WidthType.DXA },
  shading: fill ? { type: ShadingType.CLEAR, color: "auto", fill } : undefined,
  margins: { top: 50, bottom: 50, left: 100, right: 100 }, ...o,
});
const noBorders = { top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: "FFFFFF" }, insideVertical: { style: BorderStyle.SINGLE, size: 4, color: "FFFFFF" } };

// ---------- header: title left, logo right ----------
const logoBuf = fs.readFileSync(LOGO);
const header = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [7466, 3000], layout: TableLayoutType.FIXED, borders: noBorders,
  rows: [new TableRow({ children: [
    cell([
      new Paragraph({ children: [new TextRun({ text: " PROPOSAL ", font: FONT, size: 18, bold: true, color: "FFFFFF", shading: { type: ShadingType.CLEAR, color: "auto", fill: RED } })], spacing: { after: 80 } }),
      new Paragraph({ children: [new TextRun({ text: "Common Grounds, by 3C", font: FONT, size: 40, bold: true, color: INK })], spacing: { after: 40 } }),
      new Paragraph({ children: [r("Live Candid Constructive Conversations in the city's cafés, bookstores and music spaces", { size: 21, italics: true, color: MUTE })], spacing: { after: 40 } }),
      new Paragraph({ children: [r("Poulomi Saha & Puneet Nayak  ·  Vice-Chairperson's Office, ITG  ·  December 2026", { size: 17, color: MUTE })] }),
    ], 7466, null, { margins: { top: 0, bottom: 0, left: 0, right: 100 } }),
    cell([new Paragraph({ alignment: AlignmentType.RIGHT, children: [new ImageRun({ type: "png", data: logoBuf,
      transformation: { width: 170, height: Math.round(170 * 347 / 696) }, altText: { title: "3C logo", description: "Candid Constructive Conversations logo", name: "3C logo" } })] })],
      3000, null, { margins: { top: 0, bottom: 0, left: 0, right: 0 } }),
  ] })],
});

// ---------- format table ----------
const fmt = [
  ["Take a Side", "10 min", "Guests stand on the side of the room they agree with; a live poll records the opening split."],
  ["The Story Behind", "15 min", "2–3 people from opposite sides share why they believe what they do, through lived experience, not argument."],
  ["Face to Face", "25 min", "The participants talk directly to each other."],
  ["Open Table", "20 min", "The audience joins with questions, stories and pushback."],
  ["Cross the Floor", "5 min", "Everyone moves again; a closing poll shows who shifted, even a little."],
];
const cw = [2000, 900, 7566];
const formatTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: cw, layout: TableLayoutType.FIXED, borders: noBorders,
  rows: fmt.map(([a, b, c], i) => new TableRow({ children: [
    cell([p([r(a, { bold: true, color: RED })], { spacing: { after: 0 } })], cw[0], i % 2 ? GREY : TINT),
    cell([p([r(b, { color: MUTE })], { spacing: { after: 0 } })], cw[1], i % 2 ? GREY : TINT),
    cell([p([r(c)], { spacing: { after: 0 } })], cw[2], i % 2 ? GREY : TINT),
  ] })),
});

const doc = new Document({
  creator: "Poulomi Saha & Puneet Nayak", title: "Proposal: Common Grounds, by 3C",
  styles: { default: { document: { run: { font: FONT, size: SZ } } } },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 300, hanging: 220 } }, run: { color: RED } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 680, bottom: 620, left: 720, right: 720 } } },
    children: [
      header,
      h("The idea"),
      p([r("3C has shown that people who disagree can find common ground once the middlemen are removed. "),
         r("Common Grounds", { bold: true }), r(" takes that format off the screen and into community spaces: people from opposite sides of an issue meet face to face in front of a live crowd that does not just watch, but joins in.")]),
      h("Why now"),
      bullet([r("Echo chambers: ", { bold: true }), r("most people meet the other side only as a myth. This puts the real person, and the story behind their view, in the room.")]),
      bullet([r("Proven appetite: ", { bold: true }), r("young audiences already pay for talks in bars and cafés (unLecture, Pint of View, Nerd Nite).")]),
      bullet([r("Clear gap: ", { bold: true }), r("those are expert lectures. No one offers conversation between opposing sides, with a media brand behind it.")]),
      h("The format  ·  75–90 minutes  ·  50–80 guests"),
      formatTable,
      h("A neutral moderator, with the lightest possible touch"),
      p([r("The moderator is a guide, not an anchor. They take no side, offer no opinions, and never declare a winner. They step in only to:")], { spacing: { after: 30 } }),
      bullet([r("open and close each segment, and keep time;")]),
      bullet([r("hold the ground rules if the conversation turns personal;")]),
      bullet([r("bring in a quieter voice when one side dominates.")]),
      p([r("Ground rules at every table: ", { bold: true }), r("listen to understand · speak from experience · no labels · disagree and still share the table.", { color: MUTE })], { spacing: { before: 40, after: 60 } }),
      h("Starter topics and partner venues"),
      p([r("Topics: ", { bold: true }), r("arranged vs love marriage · stray dogs in our colonies · cancel culture · hustle culture vs work-life balance · moving abroad · AI and jobs.")]),
      p([r("Venues (Delhi-NCR): ", { bold: true }), r("Kunzum Books & Café · Oxford Bookstore & Cha Bar · Bahrisons · The Piano Man · Depot48 · Hauz Khas Social · cafés near DU North Campus. Venues stay ideologically neutral.")]),
      h("How it works for ITG"),
      bullet([r("Partnership: ", { bold: true }), r("the venue gives space and promotion; ITG brings the format, casting, moderation and media visibility. Tickets: free registration or ₹299–499 with a beverage.")]),
      bullet([r("Content flywheel: ", { bold: true }), r("each edition is filmed and becomes a YouTube cut, reels, a \"Cross the Floor\" moment and a follow-up X Space, keeping 3C's social channels active between studio episodes.")]),
      bullet([r("Measures: ", { bold: true }), r("attendance and repeat guests, opening vs closing poll shift, social reach, and repeat venue requests.")]),
      h("What we are proposing"),
      p([r("A pilot of ", {}), r("3 editions over 3 months", { bold: true }), r(" in Delhi at three venue types (a bookstore, a music venue and a café near a campus), followed by a monthly calendar and integration into ITG events and campus editions. "),
         r("We seek approval to begin venue conversations and plan the first edition.", { bold: true })]),
      p([r("Alternative names: ", { bold: true, color: MUTE }), r("Unbubbled · Table for Two Sides · The Other Chair · Hot Takes, Cool Heads · Chai & Contradictions · Across the Table", { color: MUTE, size: 18 })], { spacing: { before: 80 } }),
    ],
  }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("wrote", OUT); });
