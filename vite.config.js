import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        overview: resolve(__dirname, '01-overview.html'),
        marketing: resolve(__dirname, '02-marketing.html'),
        timeline: resolve(__dirname, '03-timeline.html'),
        bizplan: resolve(__dirname, '04-bizplan.html'),
        contentPlan: resolve(__dirname, 'content-plan.html'),
        designPrompts: resolve(__dirname, 'design-prompts.html'),
        campaigns: resolve(__dirname, 'campaigns.html')
      }
    }
  }
});