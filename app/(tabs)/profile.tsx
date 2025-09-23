import { AchievementsSection } from "@/components/AchievementsSection";
import { ProfileCard } from "@/components/ProfileCard";
import { ProgressSection } from "@/components/ProgressSection";
import { SettingsSection } from "@/components/SettingsSection";
import { SupportMessage } from "@/components/SupportMessage";
import { Button } from "@/components/ui/Button";
import { useAchievements } from "@/hooks/useAchievements";
import { useSettings } from "@/hooks/useSettings";
import { useUserProfile } from "@/hooks/useUserProfile";
import { Achievement } from "@/lib/achievementsData";
import { useAuthStore } from "@/store/useAuthStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const ProfileScreen: React.FC = () => {
  const { settings, stats, toggleSetting } = useSettings();
  const { achievements, completionPercentage } = useAchievements();
  const router = useRouter();
  const { logout } = useAuthStore();
  const { userProfile, memberSince, updateProfile } = useUserProfile();

  // Функция-заглушка для функций в разработке
  const handleComingSoon = (featureName: string, type: 'info' | 'warning' = 'info') => {
    const titles = {
      info: "Функция в разработке",
      warning: "Скоро будет доступно"
    };
    
    const messages = {
      info: `"${featureName}" скоро будет доступна!`,
      warning: `Мы работаем над функцией "${featureName}"`
    };

    Alert.alert(
      titles[type], 
      messages[type],
      [{ text: "Понятно", style: "default" }]
    );
  };

  const handleEditProfile = () => {
    handleComingSoon("Редактирование профиля");
  };

  const handleLogout = async () => {
    try {
      logout();
      router.replace("/(auth)/LoginScreen");
    } catch (err) {
      console.error("Ошибка при выходе:", err);
    }
  };

  const handleAchievementPress = (achievement: Achievement) => {
    handleComingSoon(`Достижение`);
  };

  const handleViewAllAchievements = () => {
    handleComingSoon("Просмотр всех достижений");
  };

  const handleProgressPress = () => {
    handleComingSoon("Детальная статистика прогресса");
  };

  const handleStatsPress = () => {
    handleComingSoon("Подробная статистика профиля");
  };

  const handleSettingPress = (settingId: string) => {
    const setting = settings.find(s => s.id === settingId);
    
    if (setting?.toggle) {
      toggleSetting(settingId);
    } else {
      // Заглушки для нетoggle настроек
      switch(settingId) {
        case 'notifications':
          handleComingSoon("Управление уведомлениями");
          break;
        case 'privacy':
          handleComingSoon("Настройки приватности");
          break;
        case 'help':
          handleComingSoon("Помощь и поддержка");
          break;
        case 'about':
          handleComingSoon("О приложении");
          break;
        case 'language':
          handleComingSoon("Смена языка");
          break;
        case 'theme':
          handleComingSoon("Смена темы оформления");
          break;
        default:
          handleComingSoon("Эта настройка");
      }
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Блок профиля */}
        <TouchableOpacity onPress={handleStatsPress}>
          <ProfileCard
            userName={userProfile.name}
            userEmail={userProfile.email}
            memberSince={memberSince}
            stats={userProfile.stats}
            onEditPress={handleEditProfile}
            isOnline={userProfile.isOnline}
          />
        </TouchableOpacity>

        {/* Достижения */}
        <TouchableOpacity onPress={() => handleComingSoon("Раздел достижений")}>
          <AchievementsSection
            achievements={achievements}
            onAchievementPress={handleAchievementPress}
            onViewAll={handleViewAllAchievements}
          />
        </TouchableOpacity>

        {/* Прогресс */}
        <TouchableOpacity onPress={handleProgressPress}>
          <ProgressSection
            completedLessons={15}
            averageRating={4.5}
            activeDays={21}
          />
        </TouchableOpacity>

        {/* Настройки */}
        <SettingsSection
          settings={settings}
          onSettingPress={handleSettingPress}
        />

        {/* Support message */}
        <SupportMessage
          type="support"
          message="Ваши данные защищены и используются только для улучшения работы приложения. Мы заботимся о вашей конфиденциальности."
        />

        {/* Logout */}
        <Button
          variant="outline"
          size="md"
          onClick={handleLogout}
          fullWidth
          icon={<AntDesign name="logout" size={18} color="#DC2626" />}
        >
          Выйти из аккаунта
        </Button>

        <Text style={styles.versionText}>Версия 1.0.0</Text>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  content: {
    padding: 20,
  },

  // Profile Card
  profileCard: {
    backgroundColor: "#4F46E5",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#4F46E5",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: "#E0E7FF",
    marginBottom: 6,
  },
  memberSince: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  memberSinceText: {
    fontSize: 12,
    color: "#A5B4FC",
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 16,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#E0E7FF",
    textAlign: "center",
    marginBottom: 4,
  },
  trendContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  trendText: {
    fontSize: 10,
    color: "#10B981",
    fontWeight: "600",
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  // Logout
  logoutButton: {
    marginBottom: 16,
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 8,
  },
});

export default ProfileScreen;