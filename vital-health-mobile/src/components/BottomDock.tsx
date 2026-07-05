import { View, Pressable } from 'react-native';
import { Icon, type IconName } from './Icon';
import { colors } from '@/theme';

interface Tab {
  id: string;
  icon: IconName;
}

const TABS: Tab[] = [
  { id: 'home',    icon: 'layers' },
  { id: 'profile', icon: 'user' },
];

export interface BottomDockProps {
  active?: string;
  onChange?: (id: string) => void;
  onAdd?: () => void;
}

const shadow = {
  shadowColor: colors.ink1,
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.18,
  shadowRadius: 24,
  elevation: 12,
};

export function BottomDock({
  active = 'home',
  onChange = () => {},
  onAdd = () => {},
}: BottomDockProps) {
  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 6,
            gap: 4,
            backgroundColor: colors.surfaceDark,
            borderRadius: 999,
          },
          shadow,
        ]}
      >
        {TABS.map(t => {
          const isActive = active === t.id;
          return (
            <Pressable
              key={t.id}
              onPress={() => onChange(t.id)}
              style={({ pressed }) => ({
                width: 48,
                height: 48,
                borderRadius: 999,
                backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <Icon
                name={t.icon}
                size={20}
                sw={2}
                color={isActive ? colors.ink1 : colors.inkInverse2}
              />
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={onAdd}
        accessibilityLabel="Add"
        style={({ pressed }) => [
          {
            width: 60,
            height: 60,
            borderRadius: 999,
            backgroundColor: colors.surfaceDark,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.85 : 1,
          },
          shadow,
        ]}
      >
        <Icon name="plus" size={22} sw={2.2} color={colors.canvasWarm} />
      </Pressable>
    </View>
  );
}
