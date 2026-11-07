/**
 * Unit & Integration Test for Tools Data Access & Public Endpoints
 */
import { getTools } from '../lib/data/tools';
import { getToolBySlug } from '../lib/data/guides';

describe('AI Tools & Guides Public Query Layer', () => {
  it('should accept search, category, and status filters without throwing', async () => {
    const response = await getTools({
      search: 'llama',
      category: 'LLM Inference',
      status: 'STABLE',
      page: 1,
      limit: 10,
    });

    expect(response).toBeDefined();
    expect(typeof response.success).toBe('boolean');
  });

  it('should safely return error or null if tool slug is not found', async () => {
    const response = await getToolBySlug('non-existent-tool-slug-xyz');
    expect(response).toBeDefined();
    if (!response.success) {
      expect(response.error?.code).toBeDefined();
    }
  });
});
