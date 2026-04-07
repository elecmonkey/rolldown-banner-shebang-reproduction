import { defineConfig } from 'rolldown';

export default defineConfig({
  input: './cli.js',
  output: {
    file: './dist/with-banner.js',
    banner: '#!/usr/bin/env node',
  }
});
