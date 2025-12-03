/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vite';
import $monacoEditorPlugin from 'vite-plugin-monaco-editor';
import type { ViteUserConfig as VitestUserConfig } from 'vitest/config';

// @ts-ignore
const monacoEditorPlugin = $monacoEditorPlugin.default ?? $monacoEditorPlugin;

const test: VitestUserConfig['test'] = {
  clearMocks: true,
  coverage: {
    provider: 'v8',
  },
  environment: 'jsdom',
  globals: true,
  setupFiles: ['./src/test/setup.ts'],
};

const config: UserConfig = {
  plugins: [
    react(),
    monacoEditorPlugin({
      customWorkers: [
        {
          entry: 'monaco-graphql/esm/graphql.worker.js',
          label: 'graphql',
        },
      ],
      languageWorkers: ['editorWorkerService', 'json'],
    }),
  ],
};

export default defineConfig({
  ...config,
  test,
} as UserConfig);
