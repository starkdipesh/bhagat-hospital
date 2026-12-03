import app from './app';
import { env } from './config/env';

app.listen(env.PORT, () => {
  console.log(`Bhagat Hospital CMS API listening on http://localhost:${env.PORT}`);
});
