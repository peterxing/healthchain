import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useRecords } from '../hooks/useRecords';
import { useAppointments } from '../hooks/useAppointments';
import { useVitals } from '../hooks/useVitals';
import { requiresUSDCApproval } from '../hooks/useUSDCPayment';

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
    })),
  },
}));

// Mock Privy
vi.mock('@privy-io/react-auth', () => ({
  usePrivy: () => ({
    user: {
      wallet: { address: '0x1234567890abcdef1234567890abcdef12345678' },
    },
    ready: true,
  }),
}));

describe('useRecords Hook', () => {
  it('should export required functions', () => {
    // Test that the hook exports the expected functions
    expect(typeof useRecords).toBe('function');
  });
});

describe('useAppointments Hook', () => {
  it('should export required functions', () => {
    expect(typeof useAppointments).toBe('function');
  });
});

describe('useVitals Hook', () => {
  it('should export required functions', () => {
    expect(typeof useVitals).toBe('function');
  });
});

describe('USDC payment helpers', () => {
  it('requires approval when allowance is missing or too small', () => {
    expect(requiresUSDCApproval(undefined, 1n)).toBe(true);
    expect(requiresUSDCApproval(999n, 1000n)).toBe(true);
  });

  it('skips approval when allowance already covers the amount', () => {
    expect(requiresUSDCApproval(1000n, 1000n)).toBe(false);
    expect(requiresUSDCApproval(1001n, 1000n)).toBe(false);
  });
});
