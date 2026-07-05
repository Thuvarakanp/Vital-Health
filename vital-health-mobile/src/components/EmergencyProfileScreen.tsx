import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';
import { colors, fonts } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export interface EmergencyProfileScreenProps {
  onBack?: () => void;
  onCall?: () => void;
}

export function EmergencyProfileScreen({
  onBack,
  onCall,
}: EmergencyProfileScreenProps) {
  const [mode, setMode] = useState<'public' | 'private'>('public');

  // Stagger-in on mount via a single Animated.Value driving opacity + Y offset.
  const mount = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(mount, {
      toValue: 1,
      duration: 520,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: true,
    }).start();
  }, [mount]);

  const reveal = (i: number) => {
    // Stagger by 70ms per index using interpolation.
    const start = i * 0.12;
    return {
      opacity: mount.interpolate({
        inputRange: [start, Math.min(1, start + 0.4)],
        outputRange: [0, 1],
        extrapolate: 'clamp' as const,
      }),
      transform: [
        {
          translateY: mount.interpolate({
            inputRange: [start, Math.min(1, start + 0.4)],
            outputRange: [14, 0],
            extrapolate: 'clamp' as const,
          }),
        },
      ],
    };
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingHorizontal: 18,
        paddingBottom: 130,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top bar */}
      <Animated.View
        style={[
          {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 8,
          },
          reveal(0),
        ]}
      >
        <IconButton
          name="chev"
          onPress={onBack}
          accessibilityLabel="Back"
          style={{ transform: [{ rotate: '180deg' }] }}
        />
        <IconButton name="share" />
      </Animated.View>

      {/* Eyebrow + LIVE chip */}
      <Animated.View
        style={[
          {
            marginTop: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          },
          reveal(1),
        ]}
      >
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '500',
            fontSize: 12,
            color: colors.ink2,
            textTransform: 'uppercase',
            letterSpacing: 0.96,
          }}
        >
          If found, this person needs:
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 999,
          }}
        >
          <PulseDot color={colors.healthy} />
          <Text
            style={{
              fontFamily: fonts.display,
              fontWeight: '600',
              fontSize: 10,
              letterSpacing: 0.6,
              color: colors.healthyInk,
            }}
          >
            LIVE
          </Text>
        </View>
      </Animated.View>

      {/* HERO */}
      <Animated.View
        style={[
          {
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            borderRadius: 26,
            padding: 18,
            marginTop: 14,
            flexDirection: 'row',
            gap: 14,
          },
          reveal(2),
        ]}
      >
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View>
            <Text
              style={{
                fontSize: 11,
                fontWeight: '500',
                color: colors.ink3,
                letterSpacing: 0.88,
                textTransform: 'uppercase',
              }}
            >
              Patient
            </Text>
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '700',
                fontSize: 22,
                letterSpacing: -0.3,
                lineHeight: 26,
                marginTop: 4,
                color: colors.ink1,
              }}
            >
              Vithuran G.
            </Text>
            <Text style={{ fontSize: 12, color: colors.ink2, marginTop: 4 }}>
              32 · Male · O.D.
            </Text>
          </View>
          <Text
            style={{
              fontFamily: fonts.mono,
              fontSize: 10,
              color: colors.ink3,
              letterSpacing: 0.4,
            }}
          >
            VTL · VTHRN · v3.5
          </Text>
        </View>
        <BigBloodBadge type="A+" />
      </Animated.View>

      {/* DRUG ALLERGIES */}
      <Animated.View style={[{ marginTop: 14 }, reveal(3)]}>
        <SectionLabel ink={colors.emergencyInk} count="2">
          Drug allergies
        </SectionLabel>

        {/* SEVERE — full-bleed */}
        <View
          style={{
            backgroundColor: colors.emergencyBg,
            borderRadius: 22,
            padding: 18,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 18,
              right: 18,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              backgroundColor: colors.emergency,
              paddingHorizontal: 11,
              paddingVertical: 5,
              borderRadius: 999,
            }}
          >
            <HeartbeatDot />
            <Text
              style={{
                color: colors.inkInverse,
                fontFamily: fonts.display,
                fontWeight: '700',
                fontSize: 11,
                letterSpacing: 0.5,
              }}
            >
              SEVERE
            </Text>
          </View>
          <Text
            style={{
              fontFamily: fonts.display,
              fontWeight: '800',
              fontSize: 36,
              letterSpacing: -0.8,
              color: colors.emergencyInk,
              lineHeight: 36,
            }}
          >
            Penicillin
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: colors.emergencyInk,
              opacity: 0.78,
              marginTop: 8,
              maxWidth: 280,
              lineHeight: 18,
            }}
          >
            Anaphylaxis — needs epinephrine on contact. Avoid all β-lactams.
          </Text>
        </View>

        {/* MODERATE */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            borderRadius: 16,
            padding: 12,
            paddingHorizontal: 14,
            marginTop: 8,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <View
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              backgroundColor: colors.warning,
            }}
          />
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '600',
                fontSize: 14,
                color: colors.ink1,
              }}
            >
              Aspirin
            </Text>
            <Text style={{ fontSize: 11, color: colors.ink2 }}>
              GI bleed history · 2023
            </Text>
          </View>
          <View
            style={{
              backgroundColor: colors.butter,
              paddingHorizontal: 10,
              paddingVertical: 3,
              borderRadius: 999,
            }}
          >
            <Text
              style={{ color: colors.butterInk, fontSize: 11, fontWeight: '600' }}
            >
              Moderate
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* CONDITIONS + MEDS */}
      <Animated.View
        style={[
          { flexDirection: 'row', gap: 10, marginTop: 14 },
          reveal(4),
        ]}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: colors.mint,
            borderRadius: 20,
            padding: 14,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              marginBottom: 10,
            }}
          >
            <Icon name="activity" size={14} sw={2} color={colors.mintInk} />
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '700',
                fontSize: 13,
                color: colors.mintInk,
              }}
            >
              Conditions
            </Text>
          </View>
          <View style={{ gap: 4 }}>
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '600',
                fontSize: 14,
                color: colors.mintInk,
              }}
            >
              Hypertension
            </Text>
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '600',
                fontSize: 14,
                color: colors.mintInk,
              }}
            >
              Type 2 Diabetes
            </Text>
          </View>
          <Text
            style={{
              fontSize: 11,
              color: colors.mintInk,
              opacity: 0.65,
              marginTop: 8,
            }}
          >
            Since 2021
          </Text>
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: colors.sky,
            borderRadius: 20,
            padding: 14,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              marginBottom: 10,
            }}
          >
            <Icon name="pill" size={14} sw={2} color={colors.skyInk} />
            <Text
              style={{
                fontFamily: fonts.display,
                fontWeight: '700',
                fontSize: 13,
                color: colors.skyInk,
              }}
            >
              Active meds
            </Text>
          </View>
          <View style={{ gap: 6 }}>
            {[
              { n: 'Metformin', d: '500mg×2' },
              { n: 'Amlodipine', d: '5mg AM' },
            ].map(m => (
              <View
                key={m.n}
                style={{ flexDirection: 'row', justifyContent: 'space-between' }}
              >
                <Text style={{ fontSize: 12.5, color: colors.skyInk, fontWeight: '600' }}>
                  {m.n}
                </Text>
                <Text
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 11,
                    color: colors.skyInk,
                    opacity: 0.85,
                  }}
                >
                  {m.d}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Animated.View>

      {/* EMERGENCY CONTACT */}
      <Animated.View style={[{ marginTop: 14 }, reveal(5)]}>
        <SectionLabel ink={colors.warningInk}>Emergency contact</SectionLabel>
        <HoldToCall
          onConfirm={onCall}
          name="Priya G."
          relation="Sister"
          phone="+91 98XXX 12345"
        />
      </Animated.View>

      {/* Preview mode toggle */}
      <Animated.View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 16,
            paddingHorizontal: 4,
          },
          reveal(6),
        ]}
      >
        <Text
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: colors.ink3,
            textTransform: 'uppercase',
            letterSpacing: 0.88,
          }}
        >
          Previewing as
        </Text>
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: colors.surfaceDark,
            borderRadius: 999,
            padding: 4,
            gap: 2,
          }}
        >
          {(
            [
              { id: 'public',  icon: 'globe' as IconName, label: 'Public' },
              { id: 'private', icon: 'lock' as IconName,  label: 'Private' },
            ] as const
          ).map(s => {
            const isActive = mode === s.id;
            return (
              <Pressable
                key={s.id}
                onPress={() => setMode(s.id)}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                  borderRadius: 999,
                  backgroundColor: isActive ? colors.canvasWarm : 'transparent',
                  opacity: pressed ? 0.85 : 1,
                })}
              >
                <Icon
                  name={s.icon}
                  size={12}
                  sw={2}
                  color={isActive ? colors.ink1 : colors.inkInverse2}
                />
                <Text
                  style={{
                    fontFamily: fonts.display,
                    fontWeight: '600',
                    fontSize: 12,
                    color: isActive ? colors.ink1 : colors.inkInverse2,
                  }}
                >
                  {s.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>
    </ScrollView>
  );
}

// ---------- Sub-components ----------

interface SectionLabelProps {
  children: ReactNode;
  ink?: string;
  count?: string | number;
}

function SectionLabel({ children, ink = colors.ink2, count }: SectionLabelProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 4,
        marginBottom: 8,
      }}
    >
      <Text
        style={{
          fontFamily: fonts.display,
          fontWeight: '600',
          fontSize: 12,
          letterSpacing: 0.96,
          textTransform: 'uppercase',
          color: ink,
          opacity: 0.85,
        }}
      >
        {children}
      </Text>
      {count != null && (
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 10,
            color: ink,
            opacity: 0.55,
          }}
        >
          · {count} recorded
        </Text>
      )}
    </View>
  );
}

function BigBloodBadge({ type = 'A+' }: { type?: string }) {
  // Soft breathing glow via opacity on a layered ring.
  const glow = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [glow]);

  return (
    <View
      style={{
        width: 132,
        height: 132,
        borderRadius: 26,
        backgroundColor: colors.emergencyBg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 26,
          opacity: glow.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.85] }),
          backgroundColor: 'rgba(225,74,63,0.08)',
        }}
      />
      <Text
        style={{
          fontSize: 9,
          fontWeight: '600',
          letterSpacing: 1.6,
          color: colors.emergency,
          opacity: 0.7,
        }}
      >
        BLOOD
      </Text>
      <Text
        style={{
          fontFamily: fonts.display,
          fontWeight: '800',
          fontSize: 64,
          letterSpacing: -2.6,
          lineHeight: 64,
          marginTop: 2,
          color: colors.emergency,
        }}
      >
        {type}
      </Text>
      <Text
        style={{
          position: 'absolute',
          bottom: 10,
          right: 14,
          fontFamily: fonts.mono,
          fontSize: 9,
          color: colors.emergency,
          opacity: 0.5,
        }}
      >
        Rh+
      </Text>
    </View>
  );
}

function PulseDot({ color }: { color: string }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(v, {
        toValue: 1,
        duration: 1800,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <View
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        backgroundColor: color,
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: -8,
          top: -8,
          width: 22,
          height: 22,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: color,
          opacity: v.interpolate({ inputRange: [0, 0.7, 1], outputRange: [0.55, 0, 0] }),
          transform: [
            {
              scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1.4] }),
            },
          ],
        }}
      />
    </View>
  );
}

function HeartbeatDot() {
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1.35, duration: 135, useNativeDriver: true }),
        Animated.timing(v, { toValue: 1,    duration: 135, useNativeDriver: true }),
        Animated.timing(v, { toValue: 1.25, duration: 135, useNativeDriver: true }),
        Animated.timing(v, { toValue: 1,    duration: 135, useNativeDriver: true }),
        Animated.delay(360),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <Animated.View
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        transform: [{ scale: v }],
      }}
    />
  );
}

interface HoldToCallProps {
  onConfirm?: () => void;
  name: string;
  relation: string;
  phone: string;
}

const HOLD_DURATION = 1100;
const R = 30;
const C = 2 * Math.PI * R;

function HoldToCall({ onConfirm, name, relation, phone }: HoldToCallProps) {
  const [done, setDone] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  const start = () => {
    if (done) return;
    animationRef.current = Animated.timing(progress, {
      toValue: 1,
      duration: HOLD_DURATION,
      easing: Easing.linear,
      useNativeDriver: false, // animating SVG strokeDashoffset
    });
    animationRef.current.start(({ finished }) => {
      if (finished) {
        setDone(true);
        onConfirm?.();
        setTimeout(() => {
          setDone(false);
          progress.setValue(0);
        }, 1400);
      }
    });
  };

  const cancel = () => {
    animationRef.current?.stop();
    if (!done) progress.setValue(0);
  };

  const dashOffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [C, 0],
  });

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        borderRadius: 22,
        padding: 14,
        marginTop: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          backgroundColor: colors.butter,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '700',
            fontSize: 15,
            color: colors.butterInk,
          }}
        >
          PG
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontFamily: fonts.display,
            fontWeight: '600',
            fontSize: 14,
            color: colors.ink1,
          }}
        >
          {name}
          <Text style={{ fontWeight: '400', color: colors.ink2 }}>
            {' · '}
            {relation}
          </Text>
        </Text>
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 11,
            color: colors.ink2,
            marginTop: 2,
          }}
        >
          {phone}
        </Text>
        <Text
          style={{
            fontSize: 10,
            color: colors.ink3,
            marginTop: 4,
            letterSpacing: 0.2,
          }}
        >
          {done ? 'Calling…' : 'Hold the button to call'}
        </Text>
      </View>

      <Pressable
        onPressIn={start}
        onPressOut={cancel}
        accessibilityLabel="Hold to call emergency contact"
        style={({ pressed }) => ({
          width: 72,
          height: 72,
          borderRadius: 999,
          backgroundColor: done ? colors.healthy : colors.emergency,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: colors.emergency,
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.3,
          shadowRadius: 28,
          elevation: 8,
          transform: [{ scale: pressed ? 0.96 : 1 }],
        })}
      >
        <Svg
          width={72}
          height={72}
          viewBox="0 0 72 72"
          style={{ position: 'absolute' }}
        >
          <Circle
            cx={36}
            cy={36}
            r={R}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={3}
            fill="none"
          />
          <AnimatedCircle
            cx={36}
            cy={36}
            r={R}
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={`${C} ${C}`}
            strokeDashoffset={dashOffset as unknown as number}
            fill="none"
            transform={`rotate(-90 36 36)`}
          />
        </Svg>
        <Icon
          name={done ? 'shield' : 'phone'}
          size={26}
          sw={2.2}
          color={colors.inkInverse}
        />
      </Pressable>
    </View>
  );
}
