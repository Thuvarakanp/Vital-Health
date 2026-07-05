import { Pressable, ScrollView, Text, View } from 'react-native';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';
import { colors, fonts } from '@/theme';

interface Tile {
  id: string;
  icon: IconName;
  title: string;
  sub: string;
  onPress?: () => void;
}

interface Profile {
  name: string;
  role: string;
  blood: string;
  color: string;
  ink: string;
}

const PROFILES: Profile[] = [
  { name: 'Vithuran G.', role: 'You',    blood: 'A+', color: colors.emergencyBg, ink: colors.emergencyInk },
  { name: 'Priya G.',    role: 'Sister', blood: 'B−', color: colors.mint,        ink: colors.mintInk },
  { name: 'Amma',        role: 'Mother', blood: 'O+', color: colors.sky,         ink: colors.skyInk },
];

export interface HomeScreenProps {
  name?: string;
  onGoEmergency?: () => void;
}

export function HomeScreen({
  name = 'Vithuran',
  onGoEmergency,
}: HomeScreenProps) {
  const tiles: Tile[] = [
    { id: 'scan',  icon: 'scan',     title: 'Scan',   sub: 'Lab reports, ID cards…' },
    { id: 'edit',  icon: 'edit',     title: 'Edit',   sub: 'Update your profile' },
    { id: 'card',  icon: 'qr',       title: 'My card', sub: 'Preview what scanners see', onPress: onGoEmergency },
    { id: 'ask',   icon: 'sparkles', title: 'Ask AI', sub: 'Decode reports, vitals' },
  ];

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 0, paddingHorizontal: 20, paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 8,
          marginBottom: 20,
        }}
      >
        <IconButton name="help" />
        <IconButton name="bell" badge={5} />
      </View>

      <View style={{ paddingTop: 12, marginBottom: 20 }}>
        <Text
          style={{
            fontFamily: fonts.display,
            fontSize: 36,
            fontWeight: '700',
            letterSpacing: -0.7,
            color: colors.ink3,
            lineHeight: 36,
          }}
        >
          Hi {name},
        </Text>
        <Text
          style={{
            fontFamily: fonts.display,
            fontSize: 38,
            fontWeight: '700',
            letterSpacing: -0.7,
            color: colors.ink1,
            lineHeight: 40,
            marginTop: 6,
          }}
        >
          How can I help{'\n'}you today?
        </Text>
      </View>

      {/* 2x2 tiles */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
        {tiles.map(t => (
          <Pressable
            key={t.id}
            onPress={t.onPress}
            style={({ pressed }) => ({
              flexGrow: 1,
              flexBasis: '47%',
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.borderStrong,
              borderRadius: 22,
              padding: 16,
              minHeight: 116,
              justifyContent: 'space-between',
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Icon name={t.icon} size={22} sw={1.6} color={colors.ink1} />
            <View>
              <Text
                style={{
                  fontFamily: fonts.display,
                  fontWeight: '700',
                  fontSize: 17,
                  letterSpacing: -0.3,
                  color: colors.ink1,
                }}
              >
                {t.title}
              </Text>
              <Text style={{ fontSize: 12, color: colors.ink2, marginTop: 2 }}>{t.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Emergency profile card */}
      <Pressable
        onPress={onGoEmergency}
        style={({ pressed }) => ({
          backgroundColor: colors.emergencyBg,
          borderRadius: 22,
          padding: 16,
          flexDirection: 'row',
          gap: 14,
          alignItems: 'center',
          marginBottom: 20,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: colors.emergency,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="alert" size={20} sw={2} color={colors.inkInverse} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: fonts.display,
              fontWeight: '700',
              fontSize: 16,
              color: colors.emergencyInk,
            }}
          >
            Emergency profile
          </Text>
          <Text style={{ fontSize: 13, color: colors.emergencyInk, opacity: 0.75 }}>
            Tap to preview what responders see
          </Text>
        </View>
        <Icon name="chev" size={18} color={colors.emergency} />
      </Pressable>

      {/* Profiles */}
      <View>
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '600',
            fontSize: 14,
            color: colors.ink2,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            marginBottom: 10,
          }}
        >
          Profiles · 3
        </Text>
        <View style={{ flexDirection: 'column', gap: 8 }}>
          {PROFILES.map((p, i) => (
            <View
              key={i}
              style={{
                backgroundColor: colors.surface,
                borderWidth: 1,
                borderColor: colors.borderStrong,
                borderRadius: 18,
                padding: 12,
                paddingHorizontal: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  backgroundColor: p.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    fontFamily: fonts.display,
                    fontWeight: '700',
                    fontSize: 13,
                    color: p.ink,
                  }}
                >
                  {p.name
                    .split(' ')
                    .map(s => s[0])
                    .slice(0, 2)
                    .join('')}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: fonts.display,
                    fontWeight: '600',
                    fontSize: 15,
                    color: colors.ink1,
                  }}
                >
                  {p.name}
                </Text>
                <Text style={{ fontSize: 12, color: colors.ink2 }}>
                  {p.role} · Blood {p.blood}
                </Text>
              </View>
              <Icon name="chev" size={16} color={colors.ink3} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
