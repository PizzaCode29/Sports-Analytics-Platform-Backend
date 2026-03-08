import { app } from './app';
import { env } from './config/env';

app.listen(env.port, () => {
  console.log(`Sports analytics backend running on port ${env.port}`);
});
