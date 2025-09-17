import { TechniqueID, techniques } from '@/lib/data';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TechniqueDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const technique = techniques[id as TechniqueID];

  if (!technique) {
    return (
      <View style={styles.container}>
        <Text>Техника не найдена</Text>
      </View>
    );
  }

  const InteractiveComponent = technique.component;

  const handleComplete = () => {
    router.replace('/techniques');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: technique.title,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.push('/techniques')} // возвращаемся к предыдущему экрану
              style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}
            >
              <MaterialCommunityIcons name="arrow-left" size={20} color="#4F46E5" />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.interactiveSection}>
          {InteractiveComponent ? (
            <InteractiveComponent
              techniqueId={technique.id}
              onComplete={handleComplete}
            />
          ) : (
            <TouchableOpacity style={styles.button} onPress={handleComplete}>
              <Text style={styles.buttonText}>Завершить</Text>
            </TouchableOpacity>
          )}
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
    padding: 10,
  },
  header: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    marginBottom: 16,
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
    textAlign: 'center',
    lineHeight: 24,
  },
  interactiveSection: {
    marginTop: 16,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});
