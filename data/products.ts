import { lotzImages, studioImages, type Artwork } from "../lib/site-config";

export type Product = {
  id: string;
  name: string;
  category: string;
  image: Artwork;
  colors?: { name: string; swatch: string }[];
  oneSize?: boolean;
};

// SAMPLE ITEMS TO BE REPLACED WITH THE SHOP'S REAL STOCK.
export const products: Product[] = [
  { id: "contrast-sleeve-tee", name: "Black Contrast-Sleeve Graphic Tee", category: "tees", image: studioImages.contrastTee, colors: [{ name: "Black and white", swatch: "#252527" }] },
  { id: "blue-butterfly-tee", name: "Blue Butterfly Print Tee", category: "tees", image: studioImages.blueButterfly, colors: [{ name: "Blue", swatch: "#285e77" }] },
  { id: "olive-eagle-tee", name: "Olive Eagle Back-Print Tee", category: "tees", image: studioImages.oliveEagle, colors: [{ name: "Olive", swatch: "#535646" }] },
  { id: "black-butterfly-tee", name: "Black Butterfly Print Tee", category: "tees", image: studioImages.blackButterfly, colors: [{ name: "Black", swatch: "#242427" }] },
  { id: "white-crest-tee", name: "White Crest Graphic Tee", category: "tees", image: studioImages.whiteCrest, colors: [{ name: "White", swatch: "#eeeef0" }] },
  { id: "grey-drawstring-trousers", name: "Light Grey Drawstring Trousers", category: "bottoms", image: studioImages.greyTrousers, colors: [{ name: "Light grey", swatch: "#b4b4b4" }] },
  { id: "brown-drawstring-trousers", name: "Brown Drawstring Trousers", category: "bottoms", image: studioImages.brownTrousers, colors: [{ name: "Brown", swatch: "#795c4e" }] },
  { id: "charcoal-joggers", name: "Charcoal Cuffed Joggers", category: "bottoms", image: studioImages.charcoalJoggers, colors: [{ name: "Charcoal", swatch: "#505054" }] },
  { id: "stone-drawstring-trousers", name: "Stone Drawstring Trousers", category: "bottoms", image: studioImages.stoneTrousers, colors: [{ name: "Stone", swatch: "#b1a89d" }] },
  { id: "black-back-print-tee", name: "Black Back-Print Oversized Tee", category: "tees", image: lotzImages.blackTee, colors: [{ name: "Black", swatch: "#19181c" }] },
  { id: "burgundy-button-down", name: "Burgundy Button-Down Shirt", category: "shirts", image: lotzImages.burgundyShirt, colors: [{ name: "Burgundy", swatch: "#542932" }] },
  { id: "black-button-down", name: "Black Button-Down Shirt", category: "shirts", image: lotzImages.blackShirt, colors: [{ name: "Black", swatch: "#19181c" }] },
];
