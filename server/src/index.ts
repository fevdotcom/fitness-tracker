import { createApp } from './app';
import { verifySupabaseConnection } from './config/db';
import { env } from './config/env';
import { logger } from './utils/logger';

const app = createApp();
const PORT = parseInt(env.PORT, 10);

void verifySupabaseConnection().then(() => {
  app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`Environment: ${env.NODE_ENV}`);
  });
});
