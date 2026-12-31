import {
  formatArea,
  getIsland,
  matchesFilter
} from "./chunk-CGQMASCW.js";
import {
  Island
} from "./chunk-QD6JTEKE.js";
import {
  CURRENT_TOP_YEAR
} from "./chunk-7GAP36IM.js";

// src/app/map/pages/top-places/top-places.data.ts
var TOP_PLACES_2026 = [
  { num: 1, name: "Xwejni Salt Pans", id: 65 },
  { num: 2, name: "Ramla Bay", id: 66 },
  { num: 3, name: "Argotti Botanic Gardens", id: 67 },
  { num: 4, name: "Qarraba Cliffs Trail", id: 72 },
  { num: 5, name: "Hondoq ir-Rummien", id: 68 },
  { num: 6, name: "Rdum il-Qammie\u0127 Viewpoint", id: 69 },
  { num: 7, name: "Wied il-Miela\u0127 Window", id: 23 },
  { num: 8, name: "Ta' Kalanka Sea Cave", id: 49 },
  { num: 9, name: "Fomm ir-Ri\u0127", id: 36 },
  { num: 10, name: "Ta' Marija Cave", id: 44 },
  { num: 11, name: "Tal-Mixta Cave", id: 41 },
  { num: 12, name: "Wied il-G\u0127asri", id: 63 },
  { num: 13, name: "Hidden Rocky Beach near \u0120nejna", id: 70 },
  { num: 14, name: "G\u0127ar ir-Ri\u0127", id: 3 },
  { num: 15, name: "Blata tal-Mel\u0127 Rock Passage", id: 71 },
  // was 40 (the overhang rock nearby) until 31 Dec 2026
  { num: 16, name: "Ix-Xaqqa Valley", id: 24 },
  { num: 17, name: "Wied Babu", id: 59 },
  { num: 18, name: "L-G\u0127ar ta' Bla Saqaf", id: 16 },
  { num: 19, name: "Xlendi Tower Coastal Path", id: 73 },
  { num: 20, name: "Mini Inland Sea", id: 52 },
  { num: 21, name: "G\u0127ar \u0126anex Sea Cave", id: 74 },
  { num: 22, name: "Carolina Grotto", id: 58 },
  { num: 23, name: "Il-Kalanka", id: 75 },
  { num: 24, name: "Paradise Bay", id: 55 },
  { num: 25, name: "Im\u0121ieba\u0127 Beach", id: 76 },
  { num: 26, name: "L-G\u0127ar ta' Santa Katarina", id: 77 },
  { num: 27, name: "Tas-Simar Natural Arch", id: 78 },
  { num: 28, name: "Munxar Path", id: 8 },
  { num: 29, name: "Dingli Cliffs", id: 19 },
  { num: 30, name: "Hidden Pool", id: 79 }
];
var TOP_PLACES_2027 = [
  { num: 1, name: "Santa Maria Caves", id: 62 },
  { num: 2, name: "Coral Lagoon", id: 13 },
  { num: 3, name: "Cave Facing Fungus Rock", id: 46 },
  { num: 4, name: "Mistra Bay", id: 18 },
  { num: 5, name: "Mdina, the Silent City", id: 31 },
  { num: 6, name: "G\u0127ajn Tuffie\u0127a Cave", id: 37 },
  { num: 7, name: "Comino Natural Window", id: 17 },
  { num: 8, name: "Victoria Lines, Top of the World", id: 32 },
  { num: 9, name: "Hofriet Window", id: 10 },
  { num: 10, name: "Cittadella", id: 64 },
  { num: 11, name: "Il-Mara", id: 2 },
  { num: 12, name: "Anchor Bay & Popeye Cliffs", id: 57 },
  { num: 13, name: "G\u0127ar i\u010B-\u010Aomb", id: 22 },
  { num: 14, name: "Inland Sea", id: 38 },
  { num: 15, name: "Shrine of Our Lady of Mount Carmel", id: 33 },
  { num: 16, name: "Ras id-Dawwara Cave", id: 35 },
  { num: 17, name: "Elephant Rock", id: 7 },
  { num: 18, name: "G\u0127ar \u0126asan Trail", id: 60 },
  { num: 19, name: "Xlendi Bay", id: 50 },
  { num: 20, name: "Mi\u0121ra l-Fer\u0127a", id: 34 },
  { num: 21, name: "Birgu (Vittoriosa)", id: 26 },
  { num: 22, name: "Cliffside Cave above Pullicino's Cove", id: 42 },
  { num: 23, name: "Il-\u0120ebla l-Imtaqqba", id: 14 },
  { num: 24, name: "L-G\u0127awse\u0121", id: 54 },
  { num: 25, name: "Chinese Garden of Serenity", id: 47 },
  { num: 26, name: "St Mark's Tower", id: 21 },
  { num: 27, name: "Wied il-G\u0127asel", id: 12 },
  { num: 28, name: "Fort St Angelo", id: 27 },
  { num: 29, name: "Lower Kalkara Gardens", id: 43 },
  { num: 30, name: "Blue Grotto", id: 1 }
];
var TOP_PLACES = {
  2026: TOP_PLACES_2026,
  2027: TOP_PLACES_2027
};
var TOP_PLACE_FILTERS = [
  { id: "all", label: "All" },
  { id: "malta", label: "Malta" },
  { id: "gozo", label: "Gozo" },
  { id: "comino", label: "Comino" },
  { id: "hidden", label: "Hidden gems" },
  { id: "cave", label: "Caves" },
  { id: "beach", label: "Beaches" },
  { id: "easy", label: "Easy to reach" }
];
function resolveTopPlaces(entries, locations) {
  const byId = new Map(locations.map((l) => [l.id, l]));
  return entries.flatMap((entry) => {
    const location = byId.get(entry.id);
    if (!location) {
      console.warn(`30 Places: location ${entry.id} (#${entry.num} ${entry.name}) not found`);
      return [];
    }
    return [{
      num: entry.num,
      rank: String(entry.num).padStart(2, "0"),
      name: entry.name,
      slug: location.slug,
      image: location.card ?? location.img,
      area: formatArea(location),
      island: getIsland(location) ?? Island.Malta,
      difficulty: location.difficulty,
      hidden: !!location.hidden,
      location
    }];
  });
}
function topPlaceNumber(locationId, year = CURRENT_TOP_YEAR) {
  return TOP_PLACES[year].find((e) => e.id === locationId)?.num ?? null;
}
function matchesTopPlaceFilter(place, filter) {
  switch (filter) {
    case "all":
      return true;
    case "malta":
      return place.island === Island.Malta;
    default:
      return matchesFilter(place.location, filter);
  }
}

export {
  TOP_PLACES,
  TOP_PLACE_FILTERS,
  resolveTopPlaces,
  topPlaceNumber,
  matchesTopPlaceFilter
};
//# sourceMappingURL=chunk-VBJ5XHQM.js.map
