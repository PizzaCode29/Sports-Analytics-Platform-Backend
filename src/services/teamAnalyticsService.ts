import { sportsDataProvider } from './sportsDataProvider';
import { average, round, sum } from '../utils/math';
import { cache } from './cacheService';

export class TeamAnalyticsService {
  async getTeamAnalytics(teamId: string, season: string) {
    const cacheKey = `team:${teamId}:${season}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const profile = await sportsDataProvider.getTeamProfile(teamId);
    const games = await sportsDataProvider.getTeamGameLogs(teamId, season);

    if (!profile || games.length === 0) return null;

    const totalPossessions = Math.max(sum(games.map((g) => g.possessions)), 1);
    const totalPointsFor = sum(games.map((g) => g.pointsFor));
    const totalPointsAgainst = sum(games.map((g) => g.pointsAgainst));
    const wins = games.filter((g) => g.win).length;
    const recentGames = games.slice(-3);

    const offensiveRating = (totalPointsFor / totalPossessions) * 100;
    const defensiveRating = (totalPointsAgainst / totalPossessions) * 100;
    const netRating = offensiveRating - defensiveRating;
    const winPct = wins / games.length;
    const eloRating = round(1500 + netRating * 12 + winPct * 100);
    const formTrend = round(average(recentGames.map((g) => g.pointsFor - g.pointsAgainst)));

    const result = {
      profile,
      season,
      gamesPlayed: games.length,
      summary: {
        record: `${wins}-${games.length - wins}`,
        winPercentage: round(winPct, 3),
        averagePointsFor: round(average(games.map((g) => g.pointsFor))),
        averagePointsAgainst: round(average(games.map((g) => g.pointsAgainst)))
      },
      advancedMetrics: {
        offensiveRating: round(offensiveRating),
        defensiveRating: round(defensiveRating),
        netRating: round(netRating),
        turnoverRate: round((sum(games.map((g) => g.turnovers)) / totalPossessions) * 100, 3),
        reboundAverage: round(average(games.map((g) => g.rebounds))),
        eloStyleRating: eloRating,
        recentFormTrend: formTrend
      },
      trend: recentGames.map((g) => ({
        date: g.date,
        pointDifferential: g.pointsFor - g.pointsAgainst,
        win: g.win
      }))
    };

    cache.set(cacheKey, result);
    return result;
  }
}

export const teamAnalyticsService = new TeamAnalyticsService();
