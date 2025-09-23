import { ProtocolID, protocols, TechniqueID, techniques } from '@/lib/data';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TechniqueDetailScreen() {
  const { 
    id, 
    mode, 
    protocolId, 
    currentIndex = 0
  } = useLocalSearchParams();
  
  const router = useRouter();

  const technique = techniques[id as TechniqueID];
  const protocol = protocolId ? protocols[protocolId as ProtocolID] : null;
  
  if (!technique) {
    return (
      <View style={styles.container}>
        <Text>Техника не найдена</Text>
      </View>
    );
  }

  const InteractiveComponent = technique.component;

  // Навигация к следующей технике в протоколе
  const goToNextTechnique = () => {
    if (mode === 'protocol' && protocolId && protocol) {
      const nextIndex = parseInt(currentIndex as string) + 1;
      
      if (nextIndex < protocol.techniques.length) {
        // Переход к следующей технике
        router.push({
          pathname: "/techniques/[id]",
          params: {
            id: protocol.techniques[nextIndex],
            mode: 'protocol',
            protocolId,
            currentIndex: nextIndex
          }
        });
      } else {
        // Протокол завершен - возврат на главную
        router.push('/(tabs)/techniques');
      }
    } else {
      // Одиночная техника - возврат к списку
      router.push('/(tabs)/techniques');
    }
  };

  const handleBack = () => {
    router.push('/(tabs)/techniques');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: technique.title,
          headerLeft: () => (
            <TouchableOpacity
              onPress={handleBack}
              style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}
            >
              <MaterialCommunityIcons name="arrow-left" size={20} color="#4F46E5" />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Компонент техники с колбэком для завершения */}
        <InteractiveComponent 
          techniqueId={technique.id}
          mode={mode as string}
          protocolId={protocolId as string}
          currentIndex={currentIndex ? parseInt(currentIndex as string) : 0}
          onComplete={goToNextTechnique}
        />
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
   
  },
  protocolHeader: {
    backgroundColor: '#EDE9FE',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  protocolTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7C3AED',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#8B5CF6',
  },
});