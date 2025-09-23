import { ProtocolID, protocols } from '@/lib/data';
import { useProtocolHistoryStore } from '@/store/useProtocolHistoryStore';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProtocolDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addProtocol } = useProtocolHistoryStore();
  
  const protocol = protocols[id as ProtocolID];
  
  if (!protocol) {
    return (
      <View style={styles.container}>
        <Text>Протокол не найден</Text>
      </View>
    );
  }
  

  const handleStartProtocol = () => {
  const firstTechniqueId = protocol.techniques[0];
  addProtocol({
    id: protocol.id,
    title: protocol.title
  });
  
  // Добавить проверку на наличие техник
  if (!firstTechniqueId) {
    alert('В протоколе нет техник');
    return;
  }
  
  router.push({
    pathname: "/techniques/[id]",
    params: {
      id: firstTechniqueId,
      mode: 'protocol',
      protocolId: protocol.id,
      currentIndex: 0,
      totalTechniques: protocol.techniques.length // Добавить для прогресса
    }
  });
};

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: protocol.title }} />
      
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{protocol.title}</Text>
          <Text style={styles.description}>
            Этот протокол состоит из {protocol.techniques.length} техник.
          </Text>
          
          <TouchableOpacity 
            style={styles.startButton}
            onPress={handleStartProtocol}
          >
            <Text style={styles.startButtonText}>Начать протокол</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
    lineHeight: 24,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  techniquesList: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  techniqueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    marginBottom: 12,
  },
  techniqueNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  techniqueNumberText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  techniqueInfo: {
    flex: 1,
  },
  techniqueTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  techniqueDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  techniqueMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  techniqueDuration: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '500',
  },
  techniqueDifficulty: {
    fontSize: 12,
    color: '#9ca3af',
  },
  progressText: {
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#e5e7eb',
    color: '#4b5563',
    fontWeight: '500',
  },
});