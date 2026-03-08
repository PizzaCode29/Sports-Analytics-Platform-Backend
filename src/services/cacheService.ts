import NodeCache from 'node-cache';
import { env } from '../config/env';

export const cache = new NodeCache({ stdTTL: env.cacheTtlSeconds });
