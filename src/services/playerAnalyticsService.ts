import { sportsDataProvider } from './sportsDataProvider';
import { average, round, standardDeviation, sum } from '../utils/math';
import { cache } from './cacheService';

export class PlayerAnalyticsService {
  async getPlayerAnalytics(playerId: string, season: string) {
    const cacheKey = `player:${playerId}:${season}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const profile = await sportsDataProvider.getPlayerProfile(playerId);
    const games = await sportsDataProvider.getPlayerGameLogs(playerId, season);

    if (!profile || games.length === 0) return null;

    const points = games.map((g) => g.points);
    const assists = games.map((g) => g.assists);
    const rebounds = games.map((g) => g.rebounds);
    const turnovers = games.map((g) => g.turnovers);
    const plusMinus = games.map((g) => g.plusMinus);

    const totalPoints = sum(points);
    const totalFga = sum(games.map((g) => g.fieldGoalAttempts));
    const totalFta = sum(games.map((g) => g.freeThrowAttempts));
    const trueShootingProxy = totalFga + 0.44 * totalFta === 0
      ? 0
      : totalPoints / (2 * (totalFga + 0.44 * totalFta));

    const recentGames = games.slice(-3);
    const recentForm = round(average(recentGames.map((g) => g.points + g.assists + g.rebounds)));

    const consistencyScore = Math.max(0, 100 - round(standardDeviation(points) * 5));
    const impactScore = round(
      average(
        games.map(
          (g) =>
            g.points +
            g.assists * 1.5 +
            g.rebounds * 1.2 +
            g.steals * 3 +
            g.blocks * 3 -
            g.turnovers * 2 +
            g.plusMinus * 0.5
        )
      )
    );

    const result = {
      profile,
      season,
      gamesPlayed: games.length,
      averages: {
        points: round(average(points)),
        assists: round(average(assists)),
        rebounds: round(average(rebounds)),
        turnovers: round(average(turnovers)),
        plusMinus: round(average(plusMinus))
      },
      advancedMetrics: {
        trueShootingProxy: round(trueShootingProxy, 3),
        assistToTurnoverRatio: round(sum(assists) / Math.max(sum(turnovers), 1)),
        consistencyScore,
        impactScore,
        recentForm
      },
      trend: recentGames.map((g) => ({
        date: g.date,
        points: g.points,
        assists: g.assists,
        rebounds: g.rebounds
      }))
    };

    cache.set(cacheKey, result);
    return result;
  }
}

export const playerAnalyticsService = new PlayerAnalyticsService();
