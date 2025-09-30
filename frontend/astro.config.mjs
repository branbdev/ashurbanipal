// @ts-check
import { defineConfig } from 'astro/config';
import 'dotenv/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    'Missing Sanity environment variables. Make sure PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET are set in your .env file.'
  );
}

// https://astro.build/config
export default defineConfig({
  integrations: [
    sanity({
      projectId,
      dataset,
      apiVersion: '2025-09-29',
      useCdn: false,
      studioBasePath: '/studio',
    }),
    react(),
  ],
});
