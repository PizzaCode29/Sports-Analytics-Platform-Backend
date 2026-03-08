import { GameLog, PlayerProfile, TeamGameLog, TeamProfile } from '../types/analytics';

export const players: PlayerProfile[] = [
  { id: 'p1', name: 'Marcus Lane', teamId: 't1', position: 'Guard' },
  { id: 'p2', name: 'Evan Brooks', teamId: 't2', position: 'Forward' }
];

export const teams: TeamProfile[] = [
  { id: 't1', name: 'Phoenix Falcons', league: 'Premier League' },
  { id: 't2', name: 'Austin Arrows', league: 'Premier League' }
];

export const playerGameLogs: Record<string, GameLog[]> = {
  p1: [
    { date: '2025-01-05', opponent: 'Austin Arrows', minutes: 35, points: 24, assists: 9, rebounds: 5, steals: 2, blocks: 0, turnovers: 3, fieldGoalAttempts: 18, freeThrowAttempts: 6, fieldGoalsMade: 9, freeThrowsMade: 5, plusMinus: 7, win: true },
    { date: '2025-01-11', opponent: 'Denver Dynamos', minutes: 33, points: 19, assists: 7, rebounds: 4, steals: 1, blocks: 0, turnovers: 2, fieldGoalAttempts: 15, freeThrowAttempts: 4, fieldGoalsMade: 7, freeThrowsMade: 4, plusMinus: 2, win: true },
    { date: '2025-01-15', opponent: 'Seattle Stormhawks', minutes: 37, points: 31, assists: 11, rebounds: 6, steals: 3, blocks: 1, turnovers: 4, fieldGoalAttempts: 22, freeThrowAttempts: 8, fieldGoalsMade: 12, freeThrowsMade: 6, plusMinus: 10, win: true },
    { date: '2025-01-22', opponent: 'Vegas Vipers', minutes: 31, points: 17, assists: 6, rebounds: 3, steals: 1, blocks: 0, turnovers: 5, fieldGoalAttempts: 14, freeThrowAttempts: 3, fieldGoalsMade: 6, freeThrowsMade: 3, plusMinus: -4, win: false },
    { date: '2025-01-28', opponent: 'Austin Arrows', minutes: 36, points: 28, assists: 10, rebounds: 7, steals: 2, blocks: 1, turnovers: 2, fieldGoalAttempts: 20, freeThrowAttempts: 7, fieldGoalsMade: 11, freeThrowsMade: 6, plusMinus: 9, win: true }
  ],
  p2: [
    { date: '2025-01-04', opponent: 'Phoenix Falcons', minutes: 34, points: 21, assists: 4, rebounds: 11, steals: 1, blocks: 2, turnovers: 2, fieldGoalAttempts: 17, freeThrowAttempts: 5, fieldGoalsMade: 8, freeThrowsMade: 4, plusMinus: -2, win: false },
    { date: '2025-01-10', opponent: 'Denver Dynamos', minutes: 32, points: 26, assists: 3, rebounds: 13, steals: 1, blocks: 3, turnovers: 3, fieldGoalAttempts: 19, freeThrowAttempts: 6, fieldGoalsMade: 10, freeThrowsMade: 5, plusMinus: 5, win: true },
    { date: '2025-01-16', opponent: 'Seattle Stormhawks', minutes: 30, points: 18, assists: 5, rebounds: 9, steals: 2, blocks: 1, turnovers: 1, fieldGoalAttempts: 13, freeThrowAttempts: 4, fieldGoalsMade: 7, freeThrowsMade: 4, plusMinus: 4, win: true },
    { date: '2025-01-23', opponent: 'Vegas Vipers', minutes: 36, points: 29, assists: 4, rebounds: 12, steals: 2, blocks: 2, turnovers: 4, fieldGoalAttempts: 21, freeThrowAttempts: 7, fieldGoalsMade: 12, freeThrowsMade: 5, plusMinus: 8, win: true },
    { date: '2025-01-30', opponent: 'Phoenix Falcons', minutes: 35, points: 23, assists: 3, rebounds: 10, steals: 1, blocks: 2, turnovers: 2, fieldGoalAttempts: 18, freeThrowAttempts: 5, fieldGoalsMade: 9, freeThrowsMade: 4, plusMinus: -1, win: false }
  ]
};

export const teamGameLogs: Record<string, TeamGameLog[]> = {
  t1: [
    { date: '2025-01-05', opponent: 'Austin Arrows', pointsFor: 110, pointsAgainst: 102, possessions: 98, turnovers: 11, rebounds: 44, assists: 24, win: true },
    { date: '2025-01-11', opponent: 'Denver Dynamos', pointsFor: 101, pointsAgainst: 96, possessions: 95, turnovers: 9, rebounds: 41, assists: 22, win: true },
    { date: '2025-01-15', opponent: 'Seattle Stormhawks', pointsFor: 118, pointsAgainst: 109, possessions: 101, turnovers: 13, rebounds: 46, assists: 28, win: true },
    { date: '2025-01-22', opponent: 'Vegas Vipers', pointsFor: 95, pointsAgainst: 103, possessions: 94, turnovers: 15, rebounds: 37, assists: 18, win: false },
    { date: '2025-01-28', opponent: 'Austin Arrows', pointsFor: 112, pointsAgainst: 100, possessions: 99, turnovers: 10, rebounds: 45, assists: 26, win: true }
  ],
  t2: [
    { date: '2025-01-04', opponent: 'Phoenix Falcons', pointsFor: 102, pointsAgainst: 110, possessions: 97, turnovers: 12, rebounds: 40, assists: 21, win: false },
    { date: '2025-01-10', opponent: 'Denver Dynamos', pointsFor: 108, pointsAgainst: 99, possessions: 96, turnovers: 10, rebounds: 42, assists: 23, win: true },
    { date: '2025-01-16', opponent: 'Seattle Stormhawks', pointsFor: 104, pointsAgainst: 98, possessions: 95, turnovers: 8, rebounds: 43, assists: 25, win: true },
    { date: '2025-01-23', opponent: 'Vegas Vipers', pointsFor: 115, pointsAgainst: 107, possessions: 100, turnovers: 11, rebounds: 47, assists: 27, win: true },
    { date: '2025-01-30', opponent: 'Phoenix Falcons', pointsFor: 99, pointsAgainst: 105, possessions: 98, turnovers: 14, rebounds: 39, assists: 20, win: false }
  ]
};
