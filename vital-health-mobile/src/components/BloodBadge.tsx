import { View, Text } from 'react-native';
import { colors, fonts } from '@/theme';

type Tone = 'emergency' | 'healthy' | 'sky';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  emergency: { bg: colors.emergencyBg, fg: colors.emergency },
  healthy:   { bg: colors.healthyBg,   fg: colors.healthyInk },
  sky:       { bg: colors.sky,         fg: colors.skyInk },
};

export interface BloodBadgeProps {
  type?: string;
  tone?: Tone;
  size?: number;
}

export function BloodBadge({ type = 'A+', tone = 'emergency', size = 64 }: BloodBadgeProps) {
  const t = TONES[tone];
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 18,
        backgroundColor: t.bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 9,
          fontWeight: '600',
          letterSpacing: 0.9,
          color: t.fg,
          opacity: 0.7,
          marginBottom: 2,
        }}
      >
        BLOOD
      </Text>
      <Text
        style={{
          fontFamily: fonts.display,
          fontWeight: '800',
          color: t.fg,
          fontSize: Math.round(size * 0.42),
          letterSpacing: -0.5,
          lineHeight: Math.round(size * 0.42),
        }}
      >
        {type}
      </Text>
    </View>
  );
}
