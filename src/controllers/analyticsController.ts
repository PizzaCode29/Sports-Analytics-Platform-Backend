import { Request, Response } from 'express';
import { z } from 'zod';
import { playerAnalyticsService } from '../services/playerAnalyticsService';
import { teamAnalyticsService } from '../services/teamAnalyticsService';

const querySchema = z.object({
  season: z.string().default('2025')
});

export const getPlayerAnalytics = async (req: Request, res: Response) => {
  const { season } = querySchema.parse(req.query);
  const result = await playerAnalyticsService.getPlayerAnalytics(req.params.playerId, season);

  if (!result) {
    return res.status(404).json({ message: 'Player analytics not found.' });
  }

  res.json(result);
};

export const getTeamAnalytics = async (req: Request, res: Response) => {
  const { season } = querySchema.parse(req.query);
  const result = await teamAnalyticsService.getTeamAnalytics(req.params.teamId, season);

  if (!result) {
    return res.status(404).json({ message: 'Team analytics not found.' });
  }

  res.json(result);
};
