/**
 * Unit & Integration Test for Progress Server Actions & RLS policies
 */
import { updateGuideProgress } from '../app/actions/progress';

describe('Progress Server Actions & Security Tests', () => {
  it('should reject unauthenticated progress update requests', async () => {
    // When called with no active session cookies, updateGuideProgress must return UNAUTHORIZED
    const response = await updateGuideProgress({
      guideId: 'test-guide-id',
      status: 'COMPLETED',
    });

    expect(response.success).toBe(false);
    expect(response.error?.code).toBe('UNAUTHORIZED');
  });

  it('should require a valid guideId parameter', async () => {
    const response = await updateGuideProgress({
      guideId: '',
      status: 'IN_PROGRESS',
    });

    expect(response.success).toBe(false);
  });
});
