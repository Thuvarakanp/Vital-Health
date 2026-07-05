import { View, Text } from 'react-native';
import { colors } from '@/theme';

export type Severity = 'Mild' | 'Moderate' | 'Severe';

const STYLES: Record<Severity, { bg: string; fg: string; dot: string }> = {
  Mild:     { bg: colors.healthyBg,   fg: colors.healthyInk,   dot: colors.healthy },
  Moderate: { bg: colors.warningBg,   fg: colors.warningInk,   dot: colors.warning },
  Severe:   { bg: colors.emergencyBg, fg: colors.emergencyInk, dot: colors.emergency },
};

export interface SeverityChipProps {
  level?: Severity;
}

export function SeverityChip({ level = 'Mild' }: SeverityChipProps) {
  const s = STYLES[level];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 9,
        paddingVertical: 3,
        borderRadius: 999,
        backgroundColor: s.bg,
        alignSelf: 'flex-start',
      }}
    >
      <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: s.dot }} />
      <Text style={{ fontSize: 12, fontWeight: '500', color: s.fg }}>{level}</Text>
    </View>
  );
}
