import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, test } from 'vitest';

import Index from '@/pages/index.astro';

// Sample test for the Vitest setup. Replace it with the first real unit test (#11).
test('renders the page heading', async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Index);

  expect(html).toMatch(/<h1[^>]*>High Level HVAC<\/h1>/);
});
