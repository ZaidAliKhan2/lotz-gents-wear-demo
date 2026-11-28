import { writeFileSync } from "node:fs";
import { selectIllustration } from "../lib/placeholder-art";
import { placeholderId } from "../lib/site-config";

const subjects = ["Storefront", "Shop interior", "Graphic T-shirt", "Polo shirt", "Printed shirt", "Joggers", "Caps", "Watches", "Shoes", "Bags", "Innerwear", "Beige polo", "Grey polo", "Jeans"];
const groups = subjects.map(subject => {
  const id = placeholderId(subject);
  const { art, colors: [light, dark, line] } = selectIllustration(subject);
  return `<g id="${id}" class="artwork">
    <defs>
      <radialGradient id="base-${id}" cx="48%" cy="32%" r="76%"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
      <pattern id="grid-${id}" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0v15" stroke="${line}" stroke-opacity=".12" stroke-width=".5" fill="none"/></pattern>
    </defs>
    <path d="M0 0h320v320H0z" fill="url(#base-${id})"/><path d="M0 0h320v320H0z" fill="url(#grid-${id})"/>
    <g fill="none" stroke="${line}" stroke-opacity=".25" stroke-width=".7">
      <circle cx="160" cy="155" r="110"/><circle cx="160" cy="155" r="96" stroke-dasharray="2 5"/>
      <path d="M160 26v22m0 213v23M28 155h25m214 0h25"/>
    </g>
    <g opacity=".92" fill="none" stroke="${line}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${art}</g>
  </g>`;
});
writeFileSync("public/placeholder.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 320 320">
  <style>.artwork{display:none}.artwork:target,svg:not(:has(:target)) #storefront{display:inline}</style>
  ${groups.join("\n")}
</svg>\n`);
