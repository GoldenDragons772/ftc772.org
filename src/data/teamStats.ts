import teamData from "@/components/Team/teamData";

// Single source of truth for FTC 772 team counts and headline metrics.
// TODO(team-verify): Home previously said "15 students", /media/ and FAQ said "14",
// and Oro said "14 humans", while teamData.tsx currently lists 12 active students
// (6 under captains + 6 members). Confirm the current active roster count and
// whether Alex and Divya should carry Captain role tags.
export const ACTIVE_CAPTAINS = teamData.filter((m) => m.type === "captain");
export const ACTIVE_MEMBERS = teamData.filter((m) => m.type === "member");
export const ALUMNI_MEMBERS = teamData.filter((m) => m.type === "mentor");

export const ACTIVE_ROSTER_COUNT = ACTIVE_CAPTAINS.length + ACTIVE_MEMBERS.length; // 12
export const CAPTAIN_COUNT = ACTIVE_CAPTAINS.length;
export const ALUMNI_COUNT = ALUMNI_MEMBERS.length;

export const TEAM_STATS = {
  teamNumber: "772",
  yearsCompeting: "20",
  outreachHoursExact: "7,500+",
  outreachHoursShort: "7.5k+",
  studentsReached: "500+",
  competitionAwards: "14",
  activeRosterCount: ACTIVE_ROSTER_COUNT,
} as const;
