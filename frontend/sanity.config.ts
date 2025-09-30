import { defineConfig } from 'sanity';
import 'dotenv/config';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from '../schemas';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    'Missing Sanity environment variables in sanity.config.ts. Make sure PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET are set.'
  );
}

export default defineConfig({
  name: 'default',
  title: 'Kur',
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
