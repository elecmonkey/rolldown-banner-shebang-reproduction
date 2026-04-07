import { defineConfig } from 'rolldown';

export default defineConfig({
  input: './cli.js',
  output: {
    file: './dist/no-banner.js',
  }
});
