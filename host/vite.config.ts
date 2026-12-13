import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

const remoteHeaderId = 'remote/Header';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    ...(mode === 'test'
      ? [
          {
            name: 'resolve-remote-for-tests',
            resolveId(source: string) {
              return source === remoteHeaderId ? `\0${remoteHeaderId}` : null;
            },
            load(id: string) {
              return id === `\0${remoteHeaderId}`
                ? 'export default () => null;'
                : null;
            },
          },
        ]
      : [
          federation({
            name: 'host',
            remotes: {
              remote: {
                type: 'module',
                name: 'remote',
                entry: 'http://localhost:5001/remoteEntry.js',
              },
            },
            shared: {
              react: { singleton: true },
              'react-dom': { singleton: true },
            },
          }),
        ]),
  ],
  build: {
    target: 'chrome89',
  },
  test: {
    environment: 'jsdom',
  },
}));
