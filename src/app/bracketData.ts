export interface Team {
  name: string;
  seed: number;
  espnId: number;
  mascot: string;
  imgKey: string;
}

export interface Matchup {
  id: string;
  team1: Team;
  team2: Team;
}

export interface Region {
  name: string;
  color: string;
  matchups: Matchup[];
}

// Mascot image URL - local screenshots from Google Images
export function mascotUrl(team: Team): string {
  return `/mascots/${team.imgKey}.jpg`;
}

export function logoUrl(espnId: number): string {
  return `https://a.espncdn.com/i/teamlogos/ncaa/500/${espnId}.png`;
}

export const regions: Region[] = [
  {
    name: "East",
    color: "#1e40af",
    matchups: [
      {
        id: "E1",
        team1: { name: "Duke", seed: 1, espnId: 150, mascot: "Blue Devils", imgKey: "duke" },
        team2: { name: "Siena", seed: 16, espnId: 2547, mascot: "Saints", imgKey: "siena" },
      },
      {
        id: "E2",
        team1: { name: "Ohio State", seed: 8, espnId: 194, mascot: "Buckeyes", imgKey: "ohio_state" },
        team2: { name: "TCU", seed: 9, espnId: 2628, mascot: "Horned Frogs", imgKey: "tcu" },
      },
      {
        id: "E3",
        team1: { name: "St. John's", seed: 5, espnId: 2599, mascot: "Red Storm", imgKey: "stjohns" },
        team2: { name: "Northern Iowa", seed: 12, espnId: 2460, mascot: "Panthers", imgKey: "northern_iowa" },
      },
      {
        id: "E4",
        team1: { name: "Kansas", seed: 4, espnId: 2305, mascot: "Jayhawks", imgKey: "kansas" },
        team2: { name: "Cal Baptist", seed: 13, espnId: 2856, mascot: "Lancers", imgKey: "cal_baptist" },
      },
      {
        id: "E5",
        team1: { name: "Louisville", seed: 6, espnId: 97, mascot: "Cardinals", imgKey: "louisville" },
        team2: { name: "South Florida", seed: 11, espnId: 58, mascot: "Bulls", imgKey: "south_florida" },
      },
      {
        id: "E6",
        team1: { name: "Michigan State", seed: 3, espnId: 127, mascot: "Spartans", imgKey: "michigan_state" },
        team2: { name: "North Dakota St", seed: 14, espnId: 2449, mascot: "Bison", imgKey: "north_dakota_state" },
      },
      {
        id: "E7",
        team1: { name: "UCLA", seed: 7, espnId: 26, mascot: "Bruins", imgKey: "ucla" },
        team2: { name: "UCF", seed: 10, espnId: 2116, mascot: "Knights", imgKey: "ucf" },
      },
      {
        id: "E8",
        team1: { name: "UConn", seed: 2, espnId: 41, mascot: "Huskies", imgKey: "uconn" },
        team2: { name: "Furman", seed: 15, espnId: 231, mascot: "Paladins", imgKey: "furman" },
      },
    ],
  },
  {
    name: "West",
    color: "#15803d",
    matchups: [
      {
        id: "W1",
        team1: { name: "Arizona", seed: 1, espnId: 12, mascot: "Wildcats", imgKey: "arizona" },
        team2: { name: "LIU", seed: 16, espnId: 2344, mascot: "Sharks", imgKey: "liu" },
      },
      {
        id: "W2",
        team1: { name: "Villanova", seed: 8, espnId: 222, mascot: "Wildcats", imgKey: "villanova" },
        team2: { name: "Utah State", seed: 9, espnId: 328, mascot: "Aggies", imgKey: "utah_state" },
      },
      {
        id: "W3",
        team1: { name: "Wisconsin", seed: 5, espnId: 275, mascot: "Badgers", imgKey: "wisconsin" },
        team2: { name: "High Point", seed: 12, espnId: 2272, mascot: "Panthers", imgKey: "high_point" },
      },
      {
        id: "W4",
        team1: { name: "Arkansas", seed: 4, espnId: 8, mascot: "Razorbacks", imgKey: "arkansas" },
        team2: { name: "Hawai'i", seed: 13, espnId: 62, mascot: "Rainbow Warriors", imgKey: "hawaii" },
      },
      {
        id: "W5",
        team1: { name: "BYU", seed: 6, espnId: 252, mascot: "Cougars", imgKey: "byu" },
        team2: { name: "Texas", seed: 11, espnId: 251, mascot: "Longhorns", imgKey: "texas" },
      },
      {
        id: "W6",
        team1: { name: "Gonzaga", seed: 3, espnId: 2250, mascot: "Bulldogs", imgKey: "gonzaga" },
        team2: { name: "Kennesaw State", seed: 14, espnId: 2320, mascot: "Owls", imgKey: "kennesaw_state" },
      },
      {
        id: "W7",
        team1: { name: "Miami (FL)", seed: 7, espnId: 2390, mascot: "Hurricanes", imgKey: "miami_fl" },
        team2: { name: "Missouri", seed: 10, espnId: 142, mascot: "Tigers", imgKey: "missouri" },
      },
      {
        id: "W8",
        team1: { name: "Purdue", seed: 2, espnId: 2509, mascot: "Boilermakers", imgKey: "purdue" },
        team2: { name: "Queens", seed: 15, espnId: 3101, mascot: "Royals", imgKey: "queens" },
      },
    ],
  },
  {
    name: "Midwest",
    color: "#b91c1c",
    matchups: [
      {
        id: "M1",
        team1: { name: "Michigan", seed: 1, espnId: 130, mascot: "Wolverines", imgKey: "michigan" },
        team2: { name: "Howard", seed: 16, espnId: 47, mascot: "Bison", imgKey: "howard" },
      },
      {
        id: "M2",
        team1: { name: "Georgia", seed: 8, espnId: 61, mascot: "Bulldogs", imgKey: "georgia" },
        team2: { name: "Saint Louis", seed: 9, espnId: 139, mascot: "Billikens", imgKey: "saint_louis" },
      },
      {
        id: "M3",
        team1: { name: "Texas Tech", seed: 5, espnId: 2641, mascot: "Red Raiders", imgKey: "texas_tech" },
        team2: { name: "Akron", seed: 12, espnId: 2006, mascot: "Zips", imgKey: "akron" },
      },
      {
        id: "M4",
        team1: { name: "Alabama", seed: 4, espnId: 333, mascot: "Crimson Tide", imgKey: "alabama" },
        team2: { name: "Hofstra", seed: 13, espnId: 2275, mascot: "Pride", imgKey: "hofstra" },
      },
      {
        id: "M5",
        team1: { name: "Tennessee", seed: 6, espnId: 2633, mascot: "Volunteers", imgKey: "tennessee" },
        team2: { name: "SMU", seed: 11, espnId: 2567, mascot: "Mustangs", imgKey: "smu" },
      },
      {
        id: "M6",
        team1: { name: "Virginia", seed: 3, espnId: 258, mascot: "Cavaliers", imgKey: "virginia" },
        team2: { name: "Wright State", seed: 14, espnId: 2750, mascot: "Raiders", imgKey: "wright_state" },
      },
      {
        id: "M7",
        team1: { name: "Kentucky", seed: 7, espnId: 96, mascot: "Wildcats", imgKey: "kentucky" },
        team2: { name: "Santa Clara", seed: 10, espnId: 2541, mascot: "Broncos", imgKey: "santa_clara" },
      },
      {
        id: "M8",
        team1: { name: "Iowa State", seed: 2, espnId: 66, mascot: "Cyclones", imgKey: "iowa_state" },
        team2: { name: "Tennessee State", seed: 15, espnId: 2634, mascot: "Tigers", imgKey: "tennessee_state" },
      },
    ],
  },
  {
    name: "South",
    color: "#ca8a04",
    matchups: [
      {
        id: "S1",
        team1: { name: "Florida", seed: 1, espnId: 57, mascot: "Gators", imgKey: "florida" },
        team2: { name: "Lehigh", seed: 16, espnId: 2329, mascot: "Mountain Hawks", imgKey: "lehigh" },
      },
      {
        id: "S2",
        team1: { name: "Clemson", seed: 8, espnId: 228, mascot: "Tigers", imgKey: "clemson" },
        team2: { name: "Iowa", seed: 9, espnId: 2294, mascot: "Hawkeyes", imgKey: "iowa" },
      },
      {
        id: "S3",
        team1: { name: "Vanderbilt", seed: 5, espnId: 238, mascot: "Commodores", imgKey: "vanderbilt" },
        team2: { name: "McNeese", seed: 12, espnId: 2377, mascot: "Cowboys", imgKey: "mcneese" },
      },
      {
        id: "S4",
        team1: { name: "Nebraska", seed: 4, espnId: 158, mascot: "Cornhuskers", imgKey: "nebraska" },
        team2: { name: "Troy", seed: 13, espnId: 2653, mascot: "Trojans", imgKey: "troy" },
      },
      {
        id: "S5",
        team1: { name: "North Carolina", seed: 6, espnId: 153, mascot: "Tar Heels", imgKey: "north_carolina" },
        team2: { name: "VCU", seed: 11, espnId: 2670, mascot: "Rams", imgKey: "vcu" },
      },
      {
        id: "S6",
        team1: { name: "Illinois", seed: 3, espnId: 356, mascot: "Fighting Illini", imgKey: "illinois" },
        team2: { name: "Penn", seed: 14, espnId: 219, mascot: "Quakers", imgKey: "penn" },
      },
      {
        id: "S7",
        team1: { name: "Saint Mary's", seed: 7, espnId: 2545, mascot: "Gaels", imgKey: "saint_marys" },
        team2: { name: "Texas A&M", seed: 10, espnId: 245, mascot: "Aggies", imgKey: "texas_am" },
      },
      {
        id: "S8",
        team1: { name: "Houston", seed: 2, espnId: 248, mascot: "Cougars", imgKey: "houston" },
        team2: { name: "Idaho", seed: 15, espnId: 70, mascot: "Vandals", imgKey: "idaho" },
      },
    ],
  },
];

// Round structure for the bracket
export const roundNames = [
  "Round of 64",
  "Round of 32",
  "Sweet 16",
  "Elite 8",
  "Final Four",
  "Championship",
];

// Generate the full bracket structure with all rounds
export interface BracketGame {
  id: string;
  round: number;
  region: string;
  position: number;
  team1Source: string | null; // matchup id or null if from round of 64
  team2Source: string | null;
}

export function generateBracketGames(): BracketGame[] {
  const games: BracketGame[] = [];

  // Round of 64 games are the initial matchups from regions
  // Round of 32: winners of adjacent R64 games play each other
  // Sweet 16: winners of adjacent R32 games
  // Elite 8: winners of adjacent S16 games
  // Final Four: East vs West, South vs Midwest (or similar)
  // Championship: FF winners

  for (const region of regions) {
    // R64 (round 0)
    for (const m of region.matchups) {
      games.push({
        id: m.id,
        round: 0,
        region: region.name,
        position: parseInt(m.id.slice(1)) - 1,
        team1Source: null,
        team2Source: null,
      });
    }

    const prefix = region.name[0];

    // R32 (round 1) - 4 games per region
    for (let i = 0; i < 4; i++) {
      games.push({
        id: `${prefix}R32_${i}`,
        round: 1,
        region: region.name,
        position: i,
        team1Source: `${prefix}${i * 2 + 1}`,
        team2Source: `${prefix}${i * 2 + 2}`,
      });
    }

    // Sweet 16 (round 2) - 2 games per region
    for (let i = 0; i < 2; i++) {
      games.push({
        id: `${prefix}S16_${i}`,
        round: 2,
        region: region.name,
        position: i,
        team1Source: `${prefix}R32_${i * 2}`,
        team2Source: `${prefix}R32_${i * 2 + 1}`,
      });
    }

    // Elite 8 (round 3) - 1 game per region
    games.push({
      id: `${prefix}E8`,
      round: 3,
      region: region.name,
      position: 0,
      team1Source: `${prefix}S16_0`,
      team2Source: `${prefix}S16_1`,
    });
  }

  // Final Four (round 4) - East vs West, Midwest vs South
  games.push({
    id: "FF1",
    round: 4,
    region: "Final Four",
    position: 0,
    team1Source: "EE8",
    team2Source: "WE8",
  });
  games.push({
    id: "FF2",
    round: 4,
    region: "Final Four",
    position: 1,
    team1Source: "SE8",
    team2Source: "ME8",
  });

  // Championship (round 5)
  games.push({
    id: "CHAMP",
    round: 5,
    region: "Championship",
    position: 0,
    team1Source: "FF1",
    team2Source: "FF2",
  });

  return games;
}
