import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { HomeScreen } from '@/components/HomeScreen';
import { BottomDock } from '@/components/BottomDock';
import { colors } from '@/theme';

export default function HomeRoute() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.canvas }}
      edges={['top']}
    >
      <View style={{ flex: 1 }}>
        <HomeScreen
          name="Vithuran"
          onGoEmergency={() => router.push('/emergency')}
        />
        <BottomDock active="home" onAdd={() => router.push('/emergency')} />
      </View>
    </SafeAreaView>
  );
}
