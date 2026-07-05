import { View, Text } from 'react-native';
import { VitalMark } from './VitalMark';
import { colors, fonts } from '@/theme';

export interface BrandLockupProps {
  surface?: string;
  size?: number;
  bg?: string;
  fg?: string;
  align?: 'horizontal' | 'stacked';
  invert?: boolean;
}

export function BrandLockup({
  surface = '',
  size = 32,
  bg,
  fg,
  align = 'horizontal',
  invert = false,
}: BrandLockupProps) {
  const wordmarkColor = invert ? colors.canvasWarm : colors.ink1;
  const subColor      = invert ? colors.inkInverse2 : colors.ink2;
  const sub = surface ? `HEALTHOS · ${surface.toUpperCase()}` : 'HEALTHOS';

  return (
    <View
      style={{
        flexDirection: align === 'stacked' ? 'column' : 'row',
        alignItems: align === 'stacked' ? 'flex-start' : 'center',
        gap: align === 'stacked' ? 8 : 10,
      }}
    >
      <VitalMark size={size} bg={bg} fg={fg} radius={Math.round(size * 0.27)} />
      <View style={{ flexDirection: 'column' }}>
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '700',
            fontSize: Math.round(size * 0.5),
            letterSpacing: -0.2,
            color: wordmarkColor,
            lineHeight: Math.round(size * 0.55),
          }}
        >
          Vital
        </Text>
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '600',
            fontSize: Math.max(9, Math.round(size * 0.28)),
            letterSpacing: 0.6,
            color: subColor,
            marginTop: 3,
          }}
        >
          {sub}
        </Text>
      </View>
    </View>
  );
}
