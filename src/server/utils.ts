import { fileURLToPath } from 'node:url';

export function isMainModule(url: string): boolean {
  return url.startsWith('file:') && process.argv[1] === fileURLToPath(url);
}
