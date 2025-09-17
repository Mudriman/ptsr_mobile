import { SupportMessage } from "@/components/SupportMessage";
import { useAttackHistoryStore } from '@/store/useAttackHistoryStore';
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface HistoryScreenProps {
  onProfileClick?: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  onProfileClick,
}) => {
  const { attacks } = useAttackHistoryStore();

  const getStateIcon = (state: string) => {
    switch (state) {
      case "тяжелое":
        return (
          <MaterialCommunityIcons name="alert-circle" size={16} color="#DC2626" />
        );
      case "среднее":
        return <MaterialCommunityIcons name="alert" size={16} color="#F59E0B" />;
      case "легкое":
        return <MaterialCommunityIcons name="check-circle" size={16} color="#059669" />;
      default:
        return <MaterialCommunityIcons name="help-circle" size={16} color="#6B7280" />;
    }
  };

  const getStateName = (state: string) => {
    switch (state) {
      case "тяжелое":
        return "Тяжелое";
      case "среднее":
        return "Среднее";
      case "легкое":
        return "Легкое";
      default:
        return state || "Не указано";
    }
  };

  const getStateBorderColor = (state: string) => {
    switch (state) {
      case "тяжелое":
        return { borderLeftColor: "#EF4444" };
      case "среднее":
        return { borderLeftColor: "#F59E0B" };
      case "легкое":
        return { borderLeftColor: "#10B981" };
      default:
        return { borderLeftColor: "#D1D5DB" };
    }
  };

  const getWeeklyCount = () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return attacks.filter(attack => new Date(attack.date) >= weekAgo).length;
  };

  const getMonthlyCount = () => {
    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);
    return attacks.filter(attack => new Date(attack.date) >= monthAgo).length;
  };

  const calculateImprovement = () => {
    if (attacks.length < 2) return 0;
    
    const sortedAttacks = [...attacks].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    const firstHalf = sortedAttacks.slice(0, Math.ceil(sortedAttacks.length / 2));
    const secondHalf = sortedAttacks.slice(Math.ceil(sortedAttacks.length / 2));
    
    const avgFirst = firstHalf.reduce((sum, attack) => {
      const severity = attack.state === "тяжелое" ? 3 : attack.state === "среднее" ? 2 : 1;
      return sum + severity;
    }, 0) / firstHalf.length;
    
    const avgSecond = secondHalf.reduce((sum, attack) => {
      const severity = attack.state === "тяжелое" ? 3 : attack.state === "среднее" ? 2 : 1;
      return sum + severity;
    }, 0) / secondHalf.length;
    
    return Math.max(0, Math.min(100, Math.round((1 - avgSecond / avgFirst) * 100)));
  };

  const weeklyCount = getWeeklyCount();
  const monthlyCount = getMonthlyCount();
  const improvement = calculateImprovement();

  return (
    <View  style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <SupportMessage
          type="progress"
          message="Вы делаете успехи! Каждый день — это шаг к восстановлению."
        />

        {/* Прогресс-блок */}
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>
            <MaterialCommunityIcons
              name="trending-down"
              size={18}
              color="#4F46E5"
            />{" "}
            Ваш прогресс
          </Text>
          <View style={styles.progressRow}>
            <View style={[styles.progressItem, { backgroundColor: "#EFF6FF" }]}>
              <Text style={[styles.progressValue, { color: "#2563EB" }]}>
                {weeklyCount}
              </Text>
              <Text style={styles.progressLabel}>За неделю</Text>
            </View>
            <View
              style={[styles.progressItem, { backgroundColor: "#ECFDF5" }]}
            >
              <Text style={[styles.progressValue, { color: "#059669" }]}>
                {monthlyCount}
              </Text>
              <Text style={styles.progressLabel}>За месяц</Text>
            </View>
            <View
              style={[styles.progressItem, { backgroundColor: "#F5F3FF" }]}
            >
              <Text style={[styles.progressValue, { color: "#7C3AED" }]}>
                {improvement}%
              </Text>
              <Text style={styles.progressLabel}>Улучшение</Text>
            </View>
          </View>
        </View>

        {/* Эпизоды */}
        <Text style={styles.sectionTitle}>
          {attacks.length > 0 ? "Недавние приступы" : "Нет записей"}
        </Text>
        
        {attacks.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="calendar-blank" size={48} color="#D1D5DB" />
            <Text style={styles.emptyText}>Здесь появятся ваши записи о приступах</Text>
          </View>
        ) : (
          attacks
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((attack) => (
            <View
              key={attack.id}
              style={[styles.episodeCard, getStateBorderColor(attack.state)]}
            >
              <View style={styles.episodeHeader}>
                <View style={styles.episodeDate}>
                  <MaterialCommunityIcons
                    name="calendar"
                    size={16}
                    color="#6B7280"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.episodeDateText}>
                    {new Date(attack.date).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}, {new Date(attack.date).toLocaleTimeString('ru-RU', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Text>
                </View>
                <View style={styles.stateBadge}>
                  {getStateIcon(attack.state)}
                  <Text style={styles.stateText}>{getStateName(attack.state)}</Text>
                </View>
              </View>

              {attack.feedback !== undefined && attack.feedback !== null && (
                <View style={styles.triggerBlock}>
                  <Text style={styles.triggerLabel}>Оценка:</Text>
                  <Text style={styles.triggerText}>
                    {attack.feedback}/5
                  </Text>
                </View>
              )}

              {attack.protocol && attack.protocol.length > 0 && (
                <View style={styles.helpedBlock}>
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={16}
                    color="#059669"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.helpedText}>
                    Выполнено шагов: {attack.protocol.length}
                  </Text>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  content: { padding: 16, paddingBottom: 32 },
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    flexDirection: "row",
  },
  progressRow: { flexDirection: "row", justifyContent: "space-between" },
  progressItem: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },
  progressValue: { fontSize: 20, fontWeight: "600" },
  progressLabel: { fontSize: 12, color: "#4B5563" },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginBottom: 12,
    color: "#111827"
  },
  episodeCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  episodeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "flex-start",
  },
  episodeDate: { flexDirection: "row", alignItems: "center", flex: 1 },
  episodeDateText: { fontSize: 12, color: "#6B7280" },
  stateBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  stateText: { fontSize: 12, marginLeft: 4, fontWeight: "500" },
  triggerBlock: { marginBottom: 8 },
  triggerLabel: { fontSize: 12, color: "#6B7280", marginBottom: 2 },
  triggerText: { fontSize: 14, fontWeight: "500", color: "#374151" },
  helpedBlock: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    padding: 8,
    borderRadius: 8,
    marginTop: 4,
  },
  helpedText: { fontSize: 14, color: "#065F46", fontWeight: "500" },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 12,
  },
});

export default HistoryScreen;