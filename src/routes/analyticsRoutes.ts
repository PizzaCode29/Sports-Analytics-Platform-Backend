import { Router } from 'express';
import { getPlayerAnalytics, getTeamAnalytics } from '../controllers/analyticsController';
import { apiKeyAuth } from '../middleware/apiKeyAuth';

const router = Router();

router.use(apiKeyAuth);
router.get('/player/:playerId', getPlayerAnalytics);
router.get('/team/:teamId', getTeamAnalytics);

export default router;
