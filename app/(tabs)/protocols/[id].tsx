import { ProtocolID, protocols, TechniqueID, techniques } from '@/lib/data';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProtocolDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const protocol = protocols[id as ProtocolID];
  
  if (!protocol) {
    return (
      <View style={styles.container}>
        <Text>Протокол не найден</Text>
      </View>
    );
  }
  const protocolTechniques = protocol.techniques.map(techId => techniques[techId]);

  const handleStartTechnique = (techniqueId: TechniqueID) => {
    router.push(`/techniques/${techniqueId}`);
  };

  const handleStartProtocol = () => {
    if (protocolTechniques.length > 0) {
      router.push(`/techniques/${protocolTechniques[0].id}`);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: protocol.title,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.push('/home')} // возвращаемся к предыдущему экрану
              style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}
            >
              <MaterialCommunityIcons name="arrow-left" size={20} color="#4F46E5" />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView style={styles.content}>
        
        <View style={styles.header}>
          <Text style={styles.title}>{protocol.title}</Text>
          <Text style={styles.description}>
            Этот протокол состоит из {protocol.techniques.length} техник, которые помогут вам справиться с текущим состоянием.
          </Text>
          
          <TouchableOpacity 
            style={styles.startButton}
            onPress={handleStartProtocol}
          >
            <Text style={styles.startButtonText}>Начать протокол</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.techniquesList}>
          <Text style={styles.sectionTitle}>Техники в протоколе</Text>
          
          {protocolTechniques.map((technique, index) => (
            <TouchableOpacity 
              key={technique.id}
              style={styles.techniqueCard}
              onPress={() => handleStartTechnique(technique.id as TechniqueID)}
            >
              <View style={styles.techniqueNumber}>
                <Text style={styles.techniqueNumberText}>{index + 1}</Text>
              </View>
              
              <View style={styles.techniqueInfo}>
                <Text style={styles.techniqueTitle}>{technique.title}</Text>
                <Text style={styles.techniqueDescription} numberOfLines={2}>
                  {technique.description}
                </Text>
                <View style={styles.techniqueMeta}>
                  <Text style={styles.techniqueDuration}>{technique.duration}</Text>
                  {technique.difficulty && (
                    <Text style={styles.techniqueDifficulty}>
                      {technique.difficulty === 'easy' && 'Легкая'}
                      {technique.difficulty === 'medium' && 'Средняя'}
                      {technique.difficulty === 'hard' && 'Сложная'}
                    </Text>
                  )}
                </View>
              </View>
              
              <MaterialIcons name="chevron-right" size={24} color="#9ca3af" />
            </TouchableOpacity>
          ))}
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
  },
  backButtonText: {
    marginLeft: 8,
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '500',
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
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
    lineHeight: 24,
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
});