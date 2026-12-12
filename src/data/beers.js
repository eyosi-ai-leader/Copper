// kind is used by the filter: hoppy | light | malty | dark
export const beers = [
  {
    id: "kettle-copper",
    name: "Kettle Copper",
    style: "Amber ale",
    kind: "malty",
    abv: 5.2,
    notes: "Toasty malt, orange peel, clean finish.",
    color: "bg-[#ff6a3d]",
  },
  {
    id: "hop-thief",
    name: "Hop Thief",
    style: "West Coast IPA",
    kind: "hoppy",
    abv: 6.8,
    notes: "Pine, grapefruit and a sharp bitter edge.",
    color: "bg-[#00a884]",
  },
  {
    id: "night-shift",
    name: "Night Shift",
    style: "Imperial stout",
    kind: "dark",
    abv: 9.0,
    notes: "Coffee, dark chocolate, vanilla bean.",
    color: "bg-[#c1124f]",
  },
  {
    id: "harbour-lager",
    name: "Harbour Lager",
    style: "Pilsner",
    kind: "light",
    abv: 4.6,
    notes: "Crisp, floral and made for a second pint.",
    color: "bg-[#3a49e0]",
  },
];

export const beerFilters = [
  { value: "all", label: "All" },
  { value: "hoppy", label: "Hoppy" },
  { value: "light", label: "Light & crisp" },
  { value: "malty", label: "Malty" },
  { value: "dark", label: "Dark" },
];