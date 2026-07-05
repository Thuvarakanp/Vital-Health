import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmergencyProfileScreen } from '@/components/EmergencyProfileScreen';
import { colors } from '@/theme';

export default function EmergencyRoute() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.canvas }}
      edges={['top']}
    >
      <EmergencyProfileScreen
        onBack={() => router.back()}
        onCall={() => Alert.alert('Calling Priya G.', '+91 98XXX 12345')}
      />
    </SafeAreaView>
  );
}
