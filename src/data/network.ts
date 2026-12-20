export interface AllianceTeam {
  number: string;
  name: string;
  location: string;
  isInternational: boolean;
}

export const US_ALLIANCE_TEAMS: AllianceTeam[] = [
  { number: "11444", name: "Garnet Squadron", location: "SC", isInternational: false },
  { number: "30380", name: "BitFlip", location: "SC", isInternational: false },
  { number: "5064", name: "Aperture Science", location: "NC", isInternational: false },
  { number: "7149", name: "ENFORCERS", location: "NJ", isInternational: false },
  { number: "6168", name: "Maniacal Mechanics", location: "SC", isInternational: false },
  { number: "30355", name: "Black Box", location: "WA", isInternational: false },
  { number: "24769", name: "TalonSkies", location: "SC", isInternational: false },
  { number: "16010", name: "Astra Machina", location: "NE", isInternational: false },
  { number: "22437", name: "Demon Dogs", location: "NY", isInternational: false },
  { number: "25576", name: "Voyager X", location: "TX", isInternational: false },
  { number: "365", name: "MOE", location: "DE", isInternational: false },
];

export const INTERNATIONAL_ALLIANCE_TEAMS: AllianceTeam[] = [
  { number: "20265", name: "Heart of RoBots", location: "Bucharest, Romania", isInternational: true },
  { number: "19500", name: "RoBEARtics", location: "Alberta, Canada", isInternational: true },
  { number: "26075", name: "Vampire Robotics", location: "Romania / Global", isInternational: true },
  { number: "19098", name: "Eastern Foxes", location: "Romania", isInternational: true },
  { number: "25538", name: "ARRA", location: "Romania", isInternational: true },
  { number: "28490", name: "ThunderBolts", location: "Athens, Greece", isInternational: true },
  { number: "33444", name: "ULYDALA", location: "Almaty, Kazakhstan", isInternational: true },
  { number: "26587", name: "Triple Six", location: "England, UK", isInternational: true },
  { number: "25416", name: "Software Therapy", location: "Dublin, Ireland", isInternational: true },
  { number: "19066", name: "AICitizens", location: "Focșani, Romania", isInternational: true },
];

export const ALL_ALLIANCE_TEAMS: AllianceTeam[] = [
  ...US_ALLIANCE_TEAMS,
  ...INTERNATIONAL_ALLIANCE_TEAMS,
];

function getCountryKey(team: AllianceTeam): string {
  if (!team.isInternational) return "United States";
  const loc = team.location.toLowerCase();
  if (loc.includes("romania")) return "Romania";
  if (loc.includes("canada")) return "Canada";
  if (loc.includes("greece")) return "Greece";
  if (loc.includes("kazakhstan")) return "Kazakhstan";
  if (loc.includes("uk") || loc.includes("england")) return "United Kingdom";
  if (loc.includes("ireland")) return "Ireland";
  return team.location;
}

export const NETWORK_TEAM_COUNT = ALL_ALLIANCE_TEAMS.length;
export const NETWORK_US_STATES_COUNT = new Set(US_ALLIANCE_TEAMS.map((t) => t.location)).size;
export const NETWORK_COUNTRY_COUNT = new Set(ALL_ALLIANCE_TEAMS.map(getCountryKey)).size;
export const NETWORK_INTL_COUNTRY_COUNT = new Set(
  INTERNATIONAL_ALLIANCE_TEAMS.map(getCountryKey)
).size;
