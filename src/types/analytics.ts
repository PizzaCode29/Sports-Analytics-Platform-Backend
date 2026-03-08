export interface GameLog {
  date: string;
  opponent: string;
  minutes: number;
  points: number;
  assists: number;
  rebounds: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fieldGoalAttempts: number;
  freeThrowAttempts: number;
  fieldGoalsMade: number;
  freeThrowsMade: number;
  plusMinus: number;
  win: boolean;
}

export interface TeamGameLog {
  date: string;
  opponent: string;
  pointsFor: number;
  pointsAgainst: number;
  possessions: number;
  turnovers: number;
  rebounds: number;
  assists: number;
  win: boolean;
}

export interface PlayerProfile {
  id: string;
  name: string;
  teamId: string;
  position: string;
}

export interface TeamProfile {
  id: string;
  name: string;
  league: string;
}
