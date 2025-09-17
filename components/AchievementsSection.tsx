import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { Achievement, achievementCategories } from "@/lib/achievementsData";


interface AchievementsSectionProps {
  achievements: Achievement[];
  onAchievementPress?: (achievement: Achievement) => void;
  onViewAll?: () => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  achievements,
  onAchievementPress,
  onViewAll
}) => {
  const completedCount = achievements.filter(a => a.completed).length;
  const totalCount = achievements.length;

  const getCategoryIcon = (categoryId: string) => {
    const category = achievementCategories.find(c => c.id === categoryId);
    return category?.icon || 'star';
  };

  const getCategoryColor = (categoryId: string) => {
    const category = achievementCategories.find(c => c.id === categoryId);
    return category?.color || '#6B7280';
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleContainer}>
          <AntDesign name="Trophy" size={18} color="#4F46E5" />
          <Text style={styles.sectionTitle}>Достижения</Text>
          <Text style={styles.achievementsCount}>
            {completedCount}/{totalCount}
          </Text>
        </View>
        {onViewAll && (
          <TouchableOpacity onPress={onViewAll}>
            <Text style={styles.viewAllText}>Все</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.achievementsScroll}
        contentContainerStyle={styles.achievementsContent}
      >
        {achievements.slice(0, 6).map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            onPress={onAchievementPress}
            categoryIcon={getCategoryIcon(achievement.category)}
            categoryColor={getCategoryColor(achievement.category)}
          />
        ))}
        
        {achievements.length > 6 && onViewAll && (
          <View style={styles.moreCard}>
            <TouchableOpacity 
              style={styles.moreButton}
              onPress={onViewAll}
            >
              <AntDesign name="plus" size={24} color="#4F46E5" />
              <Text style={styles.moreText}>
                +{achievements.length - 6}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

// Компонент карточки достижения
interface AchievementCardProps {
  achievement: Achievement;
  onPress?: (achievement: Achievement) => void;
  categoryIcon: string;
  categoryColor: string;
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onPress,
  categoryIcon,
  categoryColor
}) => {
  return (
    <TouchableOpacity
      style={styles.achievementCard}
      onPress={() => onPress?.(achievement)}
      activeOpacity={0.7}
    >
      <View style={styles.achievementHeader}>
        <View style={[
          styles.achievementIcon,
          { 
            backgroundColor: achievement.completed ? achievement.color : '#F3F4F6',
            borderColor: categoryColor + '40'
          }
        ]}>
          <AntDesign
            name={achievement.icon as any}
            size={20}
            color={achievement.completed ? '#FFFFFF' : '#6B7280'}
          />
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
            <AntDesign name={categoryIcon as any} size={8} color="#FFFFFF" />
          </View>
        </View>
        
        {achievement.completed && (
          <View style={styles.completedBadge}>
            <AntDesign name="check" size={10} color="#FFFFFF" />
          </View>
        )}
      </View>

      <Text style={[
        styles.achievementText,
        { color: achievement.completed ? '#111827' : '#6B7280' }
      ]}>
        {achievement.label}
      </Text>

      {achievement.type === 'progress' && !achievement.completed && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { 
                  width: `${(achievement.progress! / achievement.target!) * 100}%`,
                  backgroundColor: achievement.color
                }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {achievement.progress}/{achievement.target}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  achievementsCount: {
    fontSize: 14,
    color: '#6B7280',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  viewAllText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '500',
  },
  achievementsScroll: {
    marginHorizontal: -16,
  },
  achievementsContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  achievementCard: {
    width: 110,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    marginBottom: 2,
  },
  achievementHeader: {
    position: 'relative',
    marginBottom: 8,
  },
  achievementIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  completedBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  achievementText: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 2,
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    color: '#6B7280',
  },
  moreCard: {
    width: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  moreText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
    marginTop: 8,
  },
});