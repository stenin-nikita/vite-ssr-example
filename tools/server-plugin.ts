import assert from 'node:assert';
import path from 'node:path';
import { isRunnableDevEnvironment, type Plugin, type UserConfig } from 'vite';

export interface ServerPluginOptions {
  clientEntry: string;
  serverEntry: string;
}

export function serverPlugin(options: ServerPluginOptions): Plugin {
  const { clientEntry, serverEntry } = options;

  return {
    name: 'server-middleware',
    config(_inlineConfig, env) {
      const output = env.isSsrBuild
        ? {
            entry: 'server/[name].js',
            chunk: 'server/deps/[name].[hash].js',
          }
        : {
            entry: 'static/[name].[hash].js',
            chunk: 'static/chunks/[name].[hash].js',
          };

      const pluginConfig: UserConfig = {
        appType: 'custom',
        build: {
          manifest: env.isSsrBuild ? false : 'manifest.json',
          emptyOutDir: !env.isSsrBuild,
          emitAssets: !env.isSsrBuild,
          rollupOptions: {
            input: env.isSsrBuild ? serverEntry : clientEntry,
            output: {
              entryFileNames: output.entry,
              chunkFileNames: output.chunk,
              assetFileNames: 'static/assets/[name].[hash].[ext]',
            },
          },
        },
      };

      return pluginConfig;
    },
    configureServer(server) {
      const ssrEnvironment = server.environments.ssr;

      assert(isRunnableDevEnvironment(ssrEnvironment));

      const entrypoint = path.resolve(server.config.root, serverEntry);

      return () => {
        server.middlewares.use(async (req, res, next) => {
          try {
            const mod = await ssrEnvironment.runner.import(entrypoint);

            await mod.default(req, res);
          } catch (err) {
            next(err);
          }
        });
      };
    },
  };
}
