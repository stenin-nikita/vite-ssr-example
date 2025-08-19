import { promises as fsp } from 'node:fs';
import type { Request, Response } from 'express';
import { renderToPipeableStream } from 'react-dom/server';

import { Root, type Entry } from '@client/app';

export class Renderer {
  #manifestPath: string;
  #manifest: Record<string, Entry> | null = null;

  constructor(manifestPath: string) {
    this.#manifestPath = manifestPath;
  }

  async render(_request: Request, response: Response) {
    const entry = await this.#getEntry('src/client/main.tsx');

    const { pipe } = renderToPipeableStream(<Root entry={entry} />, {
      onShellReady() {
        response.statusCode = 200;
        response.setHeader('content-type', 'text/html');

        pipe(response);
      },
      onShellError() {
        response.statusCode = 500;
        response.setHeader('content-type', 'text/html');
        response.send('<h1>Something went wrong</h1>');
      },
    });
  }

  async #getEntry(key: string): Promise<Entry> {
    if (import.meta.env.DEV) {
      return { file: key, css: [] };
    }

    if (!this.#manifest) {
      const content = await fsp.readFile(this.#manifestPath, 'utf-8');

      this.#manifest = JSON.parse(content) as Record<string, Entry>;
    }

    return this.#manifest[key];
  }
}
