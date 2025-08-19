import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsConfigPath from 'vite-tsconfig-paths';

import { serverPlugin } from './tools/server-plugin';

export default defineConfig({
  plugins: [
    react(),
    serverPlugin({
      clientEntry: 'src/client/main.tsx',
      serverEntry: 'src/server/main.ts',
    }),
    tsConfigPath(),
  ],
});
