import type { FC } from 'react';

import viteLogo from '@client/assets/vite.svg';

import { App } from './app';

export interface Entry {
  file: string;
  css: string[];
}

export interface RootProps {
  entry?: Entry;
}

export const Root: FC<RootProps> = (props) => {
  const { entry } = props;

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href={viteLogo} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Vite + React + TS + SSR</title>

        {import.meta.env.SSR && (
          <>
            {entry &&
              entry.css.map((url) => (
                <link key={url} rel="stylesheet" href={assetUrl(url)} />
              ))}
            {import.meta.env.DEV && (
              <>
                <script type="module" src={assetUrl('@vite/client')}></script>
                <script
                  type="module"
                  dangerouslySetInnerHTML={{
                    __html: `import RefreshRuntime from '${
                      import.meta.env.BASE_URL
                    }@react-refresh'
              RefreshRuntime.injectIntoGlobalHook(window)
              window.$RefreshReg$ = () => {}
              window.$RefreshSig$ = () => (type) => type
              window.__vite_plugin_react_preamble_installed__ = true`,
                  }}
                />
              </>
            )}
          </>
        )}
      </head>
      <body>
        <div id="root">
          <App />
        </div>
        {import.meta.env.SSR && entry && (
          <script type="module" src={assetUrl(entry.file)}></script>
        )}
      </body>
    </html>
  );
};

function assetUrl(url: string) {
  return `${import.meta.env.BASE_URL}${url}`;
}
