import express from 'express';

import { MANIFEST_PATH, PORT, STATIC_DIR, STATIC_PREFIX } from './constants';
import { Renderer } from './renderer';
import { isMainModule } from './utils';

const mainModule = isMainModule(import.meta.url);
const renderer = new Renderer(MANIFEST_PATH);
const app = express();

if (mainModule) {
  app.use(STATIC_PREFIX, express.static(STATIC_DIR));
}

app.use('*all', async (req, res) => {
  await renderer.render(req, res);
});

if (mainModule) {
  app.listen(PORT, () => {
    console.log(`Application started on http://localhost:${PORT}`);
  });
}

export default app;

if (import.meta.hot) {
  import.meta.hot.accept();
}
