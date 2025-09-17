// components/profile/ProgressSection.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';

interface ProgressSectionProps {
  completedLessons?: number;
  averageRating?: number;
  activeDays?: number;
  onViewDetails?: () => void;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({
  completedLessons = 12,
  averageRating = 4.2,
  activeDays = 18,
  onViewDetails
}) => {
  const metrics = [
    {
      id: "lessons",
      label: "Пройдено уроков",
      value: completedLessons,
      maxValue: 20,
      color: "#6366F1",
      icon: "book" as const,
      unit: "уроков"
    },
    {
      id: "rating",
      label: "Средний балл",
      value: averageRating,
      maxValue: 5,
      color: "#10B981",
      icon: "staro" as const,
      unit: "из 5"
    },
    {
      id: "activity",
      label: "Активных дней",
      value: activeDays,
      maxValue: 30,
      color: "#8B5CF6",
      icon: "calendar" as const,
      unit: "дней"
    }
  ];

  const calculatePercentage = (value: number, maxValue: number) => {
    return Math.min(100, Math.round((value / maxValue) * 100));
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <AntDesign name="linechart" size={20} color="#4F46E5" />
          <Text style={styles.cardTitle}>Мой прогресс</Text>
        </View>
        {onViewDetails && (
          <TouchableOpacity onPress={onViewDetails}>
            <Text style={styles.viewAllText}>Все</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.progressContainer}>
        {metrics.map((metric) => {
          const percentage = calculatePercentage(metric.value, metric.maxValue);
          
          return (
            <View key={metric.id} style={styles.progressItem}>
              <View style={styles.progressHeader}>
                <View style={styles.progressLabelContainer}>
                  <AntDesign 
                    name={metric.icon} 
                    size={16} 
                    color={metric.color} 
                  />
                  <Text style={styles.progressLabel}>{metric.label}</Text>
                </View>
                <Text style={styles.progressValue}>
                  {metric.value} {metric.unit}
                </Text>
              </View>
              
              <View style={styles.progressBarBg}>
                <View
                  style={[
                    styles.progressBar,
                    { 
                      width: `${percentage}%`, 
                      backgroundColor: metric.color,
                    }
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>

      {/* Мотивационное сообщение */}
      <View style={styles.motivationContainer}>
        <AntDesign name="staro" size={14} color="#F59E0B" />
        <Text style={styles.motivationText}>
          {completedLessons >= 10 ? 'Отличная работа! ' : 'Продолжайте в том же духе! '}
          Вы на правильном пути.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  viewAllText: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "500",
  },
  progressContainer: {
    gap: 12,
  },
  progressItem: {
    gap: 6,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  progressValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4F46E5",
  },
  progressBarBg: {
    height: 4,
    backgroundColor: "#F3F4F6",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
  },
  motivationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFBEB",
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  motivationText: {
    fontSize: 12,
    color: "#92400E",
    flex: 1,
  },
});