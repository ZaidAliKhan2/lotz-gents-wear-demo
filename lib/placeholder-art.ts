// Editorial illustrations used only while shop photography is unavailable.
export const artColors = {
  sand: ["#66513d", "#241d16", "#efcd91"],
  olive: ["#455447", "#1b241d", "#c8d0a6"],
  smoke: ["#585854", "#242423", "#ddd8c7"],
  clay: ["#66504b", "#291f1e", "#e6bbab"],
  indigo: ["#46515d", "#1c252f", "#c2cbd5"],
} as const;

const tee = '<path d="m96 74 38-17q26 23 52 0l38 17 48 37-28 45-29-16-5 108H110l-5-108-29 16-28-45z"/><path d="M132 62q28 38 56 0M103 91l-16 47m130-47 16 47M117 233h86"/>';
const polo = '<path d="m95 76 39-19h52l39 19 43 39-26 45-28-18-4 106H110l-4-106-28 18-26-45z"/><path d="m135 57 25 23-13 25-24-31m62-17-25 23 13 25 24-31m-37 9v56m-44 94h88"/><circle cx="165" cy="107" r="2"/><circle cx="165" cy="121" r="2"/>';
const shirt = '<path d="m101 74 35-21h48l35 21 27 32 23 112-37 10-24-88 3 101q-51 17-102 0l3-101-24 88-37-10 23-112z"/><path d="m136 53 24 23-14 30-22-34m60-19-24 23 14 30 22-34m-36 4v170m-40-108 24 18m38 16 19 15m-76 14 20 18m40-109 14 11m-20 93 18 13"/>';
const pants = '<path d="M109 57h102l13 58 25 138-49 6-40-123-40 123-49-6 25-138z"/><path d="M106 73h108m-79 5-14 36-27 10m91-46 14 36 27 10m-66-46v58m-75 102 38 5m74 0 38-5"/>';
const cap = '<path d="M51 165q0-77 78-86 74-8 112 71l-71 46q-78 2-119-31Z"/><path d="M170 196q51-53 91-40 30 10 16 25-20 19-105 27-43 4-59-12m16-117q-29 33-18 113m42-111q34 40 31 101"/>';
const watch = '<path d="m131 47 4 66m54-66-4 66m-54 117 4-65m54 65-4-65M131 47h58m-58 183h58m-25-178v35m0 106v32"/><circle cx="160" cy="139" r="52"/><circle cx="160" cy="139" r="43"/><path d="M160 107v8m0 48v8m-32-32h8m48 0h8m-32-23v23l16 8m37-15h9v14h-9"/>';
const shoe = '<path d="M48 181q20-13 44-29l25-44 24 4 20 25 59 22 39 9q17 8 17 25v16H44v-15q0-9 4-13z"/><path d="M46 194h225m-179-42 47 18 43-9m-67-37 24 11m-32 3 27 14m28-16 18 17"/>';
const bag = '<path d="M103 108h114l21 27-8 106H90l-8-106zm21 1V92q0-39 36-39t36 39v17m-114 28h156m-120 18h84v55h-84zm12 18h60"/>';
const innerwear = '<path d="M84 81h152l11 103-53 36-34-51-34 51-53-36z"/><path d="M83 96h154m-77 0v73M75 165l51 34m119-34-51 34"/>';
const storefront = '<path d="M60 231V89h200v142M48 231h224M60 122h200m-170 109v-91h140v91m-43-90v90m-55-90v90m-43-41h140"/><path d="M76 101h168v10H76zM90 159l42 31m0-31-42 31m97 0 42-31m-42 0 42 31"/>';
const interior = '<path d="M60 241V72h200v169M60 100h200M84 225V130h153v95m-153-28h153M106 142l13-10 13 10m-26 2h26l5 35h-36zm42-2 13-10 13 10m-26 2h26l5 35h-36zm42-2 13-10 13 10m-26 2h26l5 35h-36z"/>';

export function selectIllustration(query: string) {
  const key = query.toLowerCase();
  if (key.includes("storefront")) return { art: storefront, colors: artColors.sand };
  if (key.includes("interior")) return { art: interior, colors: artColors.smoke };
  if (key.includes("polo")) return { art: polo, colors: key.includes("grey") ? artColors.smoke : artColors.sand };
  if (key.includes("t-shirt")) return { art: tee + '<path d="m160 114 13 22 25 6-17 18 3 24-24-10-24 10 3-24-17-18 25-6z"/><circle cx="160" cy="151" r="42"/>', colors: artColors.olive };
  if (key.includes("shirt")) return { art: shirt, colors: artColors.clay };
  if (key.includes("jeans") || key.includes("joggers")) return { art: pants, colors: artColors.indigo };
  if (key.includes("watch")) return { art: watch, colors: artColors.sand };
  if (key.includes("cap")) return { art: cap, colors: artColors.smoke };
  if (key.includes("shoe")) return { art: shoe, colors: artColors.indigo };
  if (key.includes("bag")) return { art: bag, colors: artColors.clay };
  return { art: innerwear, colors: artColors.olive };
}
