import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

const stubbedRemoteIds = ['remote/Header', 'products/ProductList', 'products/PromoBanner'];

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    ...(mode === 'test'
      ? [
          {
            name: 'resolve-remote-for-tests',
            resolveId(source: string) {
              return stubbedRemoteIds.includes(source) ? `\0${source}` : null;
            },
            load(id: string) {
              return stubbedRemoteIds.some((remoteId) => id === `\0${remoteId}`)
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
              products: {
                type: 'module',
                name: 'products',
                entry: 'http://localhost:5002/remoteEntry.js',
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
