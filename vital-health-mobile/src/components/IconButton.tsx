import { Pressable, View, Text, type StyleProp, type ViewStyle } from 'react-native';
import { Icon, type IconName } from './Icon';
import { colors, fonts } from '@/theme';

export interface IconButtonProps {
  name: IconName;
  onPress?: () => void;
  badge?: string | number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function IconButton({
  name,
  onPress,
  badge,
  style,
  accessibilityLabel,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? name}
      style={({ pressed }) => [
        {
          width: 40,
          height: 40,
          borderRadius: 999,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.borderStrong,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.7 : 1,
        },
        style,
      ]}
    >
      <Icon name={name} size={18} color={colors.ink1} />
      {badge != null && (
        <View
          style={{
            position: 'absolute',
            top: -4,
            right: -4,
            minWidth: 18,
            height: 18,
            paddingHorizontal: 5,
            borderRadius: 999,
            backgroundColor: colors.emergency,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontFamily: fonts.display,
              fontSize: 11,
              fontWeight: '600',
              color: colors.inkInverse,
            }}
          >
            {badge}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
