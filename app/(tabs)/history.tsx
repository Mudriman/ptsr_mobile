import { SupportMessage } from '@/components/SupportMessage';
import { useProtocolHistoryStore } from '@/store/useProtocolHistoryStore';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const HistoryScreen = () => {
    const { history } = useProtocolHistoryStore();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <SupportMessage
          type="progress"
          message="Вы делаете успехи! Каждый протокол приближает вас к цели."
        />

        <Text style={styles.sectionTitle}>
          {history.length > 0 ? "Пройденные протоколы" : "Нет записей"}
        </Text>

        {history.length === 0 ? (
          <Text style={styles.emptyText}>
            Здесь появятся ваши завершённые протоколы
          </Text>
        ) : (
          history
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((item) => (
              <View key={item.id} style={styles.card}>
                <Text style={styles.protocolTitle}>{item.title}</Text>
                <Text style={styles.protocolDate}>
                  {new Date(item.date).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </View>
            ))
        )}
      </ScrollView>
    </View>
  );
};

export default HistoryScreen;


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 12 },
  emptyText: { fontSize: 14, color: "#6B7280", textAlign: "center", marginTop: 20 },
  card: {
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  protocolTitle: { fontSize: 16, fontWeight: "600" },
  protocolDate: { fontSize: 14, color: "#6B7280", marginTop: 4 },
});
