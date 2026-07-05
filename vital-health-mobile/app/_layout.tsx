import { useFonts } from 'expo-font';
import {
  BricolageGrotesque_400Regular,
  BricolageGrotesque_500Medium,
  BricolageGrotesque_600SemiBold,
  BricolageGrotesque_700Bold,
  BricolageGrotesque_800ExtraBold,
} from '@expo-google-fonts/bricolage-grotesque';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
} from '@expo-google-fonts/jetbrains-mono';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { colors } from '@/theme';

export default function RootLayout() {
  // Register fonts under the family names referenced from src/theme/index.ts.
  // The Google-fonts packages export glyphs at multiple weights — we alias them
  // all to a single family name so `fontFamily: 'BricolageGrotesque'` + a
  // `fontWeight` style resolves correctly.
  const [loaded] = useFonts({
    BricolageGrotesque: BricolageGrotesque_400Regular,
    'BricolageGrotesque-500': BricolageGrotesque_500Medium,
    'BricolageGrotesque-600': BricolageGrotesque_600SemiBold,
    'BricolageGrotesque-700': BricolageGrotesque_700Bold,
    'BricolageGrotesque-800': BricolageGrotesque_800ExtraBold,
    JetBrainsMono: JetBrainsMono_400Regular,
    'JetBrainsMono-500': JetBrainsMono_500Medium,
    'JetBrainsMono-600': JetBrainsMono_600SemiBold,
  });

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1, backgroundColor: colors.canvas }}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.canvas },
            animation: 'slide_from_right',
          }}
        />
      </View>
    </SafeAreaProvider>
  );
}
