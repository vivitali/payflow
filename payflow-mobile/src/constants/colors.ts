export const Colors = {
  // Primary (Trust Blue)
  primary: '#2563EB',
  primaryLight: '#DBEAFE',
  primaryDark: '#1E40AF',

  // Semantic
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  info: '#3B82F6',
  infoLight: '#DBEAFE',

  // Surfaces
  background: '#FFFFFF',
  surfaceElevated: '#F9FAFB',
  surfaceOverlay: '#F3F4F6',

  // Borders
  borderLight: '#E5E7EB',
  borderMedium: '#D1D5DB',

  // Text
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textTertiary: '#6B7280',
  textDisabled: '#9CA3AF',
  textInverse: '#FFFFFF',
} as const;

export type Urgency = 'overdue' | 'urgent' | 'soon' | 'upcoming';

export function urgencyColor(urgency: Urgency | null | undefined): string {
  switch (urgency) {
    case 'overdue':
    case 'urgent':
      return Colors.danger;
    case 'soon':
      return Colors.warning;
    case 'upcoming':
      return Colors.success;
    default:
      return Colors.textDisabled;
  }
}

export function urgencyBackground(urgency: Urgency | null | undefined): string {
  switch (urgency) {
    case 'overdue':
    case 'urgent':
      return Colors.dangerLight;
    case 'soon':
      return Colors.warningLight;
    case 'upcoming':
      return Colors.successLight;
    default:
      return Colors.surfaceElevated;
  }
}
