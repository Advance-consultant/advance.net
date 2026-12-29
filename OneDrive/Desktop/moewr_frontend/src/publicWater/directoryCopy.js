// export const directoryCopy = {
//   en: { title: 'Explore Water Infrastructure', intro: 'Find registered water points by location, type and operational status.', search: 'Search code or village', region: 'Region', district: 'District', type: 'Type', status: 'Status', all: 'All', apply: 'Search water points', clear: 'Clear filters', loading: 'Loading water points…', error: 'Water infrastructure data is temporarily unavailable.', retry: 'Try again', empty: 'No water points match your search.', missing: 'This water point is not available to the public.', unavailable: 'The public water directory is not available yet.', details: 'View details', back: 'Back to water infrastructure', home: 'Back to homepage', map: 'View GIS Map', code: 'Water Point Code', village: 'Village / Site', updated: 'Last updated', location: 'Location', noMap: 'No public map location is available.', previous: 'Previous', next: 'Next', page: 'Page', results: 'water points found', of: 'of', note: 'Public registry information supports planning and coordination. Operational conditions may change after the last update.' },
//   so: { title: 'Sahami Kaabayaasha Biyaha', intro: 'Ku raadi goobaha biyaha gobolka, degmada, nooca iyo xaaladda shaqo.', search: 'Raadi koodhka ama tuulada', region: 'Gobolka', district: 'Degmada', type: 'Nooca', status: 'Xaaladda', all: 'Dhammaan', apply: 'Raadi goobaha biyaha', clear: 'Nadiifi shaandhaynta', loading: 'Goobaha biyaha ayaa soo dhacaya…', error: 'Xogta kaabayaasha biyaha si ku meel gaar ah lama heli karo.', retry: 'Mar kale isku day', empty: 'Ma jiraan goobo biyo oo ku habboon raadintaada.', missing: 'Goobtan biyaha dadweynuhu ma heli karaan.', unavailable: 'Diiwaanka dadweynaha weli lama heli karo.', details: 'Eeg faahfaahinta', back: 'Ku noqo kaabayaasha biyaha', home: 'Ku noqo bogga hore', map: 'Eeg Khariidadda GIS', code: 'Koodhka Goobta Biyaha', village: 'Tuulada / Goobta', updated: 'Cusboonaysiintii ugu dambeysay', location: 'Goobta', noMap: 'Goob dadweyne oo khariidadda lagu muujiyo lama hayo.', previous: 'Hore', next: 'Xiga', page: 'Bogga', results: 'goobood oo biyo ah ayaa la helay', of: 'ee', note: 'Xogta diiwaanka dadweynuhu waxay taageertaa qorsheynta iyo wada-shaqeynta. Xaaladdu way isbeddeli kartaa kadib cusboonaysiintii ugu dambeysay.' },
// };
// export const types = [['BOREHOLE', 'Borehole', 'Ceel Riig'], ['SHALLOW_WELL', 'Shallow Well', 'Ceel Gacmeed']];
// export const statuses = [['FUNCTIONAL', 'Functional', 'Shaqeynaya'], ['NON_FUNCTIONAL', 'Non-Functional', 'Aan Shaqeynayn'], ['UNDER_MAINTENANCE', 'Under Maintenance', 'Dayactir ku Jira'], ['PARTIALLY_FUNCTIONAL', 'Partially Functional', 'Qayb ahaan Shaqeynaya'], ['ABANDONED', 'Abandoned', 'Laga Tagay'], ['UNKNOWN', 'Unknown', 'Aan La Ogeyn']];
// export function publicValue(value, so) {
//   const row = [...types, ...statuses].find(r => r[1] === value);
//   return row ? row[so ? 2 : 1] : value;
// }


export const directoryCopy = {
  en: {
    title: "Explore Water Infrastructure",
    intro:
      "Find registered water points by location, type and operational status.",
    search: "Search code or village",
    region: "Region",
    district: "District",
    type: "Type",
    status: "Status",
    all: "All",
    apply: "Search water points",
    clear: "Clear filters",
    loading: "Loading water points…",
    error:
      "Water infrastructure data is temporarily unavailable.",
    retry: "Try again",
    empty: "No water points match your search.",
    missing:
      "This water point is not available to the public.",
    unavailable:
      "The public water directory is not available yet.",
    details: "View details",
    back: "Back to water infrastructure",
    home: "Back to homepage",
    map: "View GIS Map",
    code: "Water Point Code",
    village: "Village / Site",
    updated: "Last updated",
    location: "Location",
    noMap:
      "No public map location is available.",
    previous: "Previous",
    next: "Next",
    page: "Page",
    results: "water points found",
    of: "of",
    note:
      "Public registry information supports planning and coordination. Operational conditions may change after the last update.",
  },

  so: {
    title: "Sahami Kaabayaasha Biyaha",
    intro:
      "Ku raadi goobaha biyaha gobolka, degmada, nooca iyo xaaladda shaqo.",
    search: "Raadi koodhka ama tuulada",
    region: "Gobolka",
    district: "Degmada",
    type: "Nooca",
    status: "Xaaladda",
    all: "Dhammaan",
    apply: "Raadi goobaha biyaha",
    clear: "Nadiifi shaandhaynta",
    loading: "Goobaha biyaha ayaa soo dhacaya…",
    error:
      "Xogta kaabayaasha biyaha si ku meel gaar ah lama heli karo.",
    retry: "Mar kale isku day",
    empty:
      "Ma jiraan goobo biyo oo ku habboon raadintaada.",
    missing:
      "Goobtan biyaha dadweynuhu ma heli karaan.",
    unavailable:
      "Diiwaanka dadweynaha weli lama heli karo.",
    details: "Eeg faahfaahinta",
    back: "Ku noqo kaabayaasha biyaha",
    home: "Ku noqo bogga hore",
    map: "Eeg Khariidadda GIS",
    code: "Koodhka Goobta Biyaha",
    village: "Tuulada / Goobta",
    updated: "Cusboonaysiintii ugu dambeysay",
    location: "Goobta",
    noMap:
      "Goob dadweyne oo khariidadda lagu muujiyo lama hayo.",
    previous: "Hore",
    next: "Xiga",
    page: "Bogga",
    results:
      "goobood oo biyo ah ayaa la helay",
    of: "ee",
    note:
      "Xogta diiwaanka dadweynuhu waxay taageertaa qorsheynta iyo wada-shaqeynta. Xaaladdu way isbeddeli kartaa kadib cusboonaysiintii ugu dambeysay.",
  },
};

export const types = [
  [
    "BOREHOLE",
    "Borehole",
    "Ceel Dheer",
  ],
  [
    "SHALLOW_WELL",
    "Shallow Well",
    "Ceel Gaaban",
  ],
  [
    "BARKAD",
    "Barkad",
    "Barkad",
  ],
  [
    "WATER_PAN",
    "Water Pan",
    "Water Pan",
  ],
  [
    "WATER_KIOSK",
    "Water Kiosk",
    "Water Kiosk",
  ],
];

export const statuses = [
  [
    "FUNCTIONAL",
    "Functional",
    "Shaqeynaya",
  ],
  [
    "NON_FUNCTIONAL",
    "Non-Functional",
    "Aan Shaqeynayn",
  ],
  [
    "UNDER_MAINTENANCE",
    "Under Maintenance",
    "Dayactir ku Jira",
  ],
  [
    "PARTIALLY_FUNCTIONAL",
    "Partially Functional",
    "Qayb ahaan Shaqeynaya",
  ],
  [
    "ABANDONED",
    "Abandoned",
    "Laga Tagay",
  ],
  [
    "UNKNOWN",
    "Unknown",
    "Aan La Ogeyn",
  ],
];

export function publicValue(value, so) {
  const row = [
    ...types,
    ...statuses,
  ].find(
    (item) =>
      item[0] === value ||
      item[1] === value,
  );

  return row
    ? row[so ? 2 : 1]
    : value;
}