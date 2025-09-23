import { SupportMessage } from "@/components/SupportMessage";
import { Button } from "@/components/ui/Button";
import { EvilIcons, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ResourcesScreenProps {
  onProfileClick?: () => void;
}

interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
  icon: string;
  primary?: boolean;
  name2?: string;
  whatsapp?: string;
  telegram?: string;
}

interface Resource {
  id: number;
  title: string;
  description: string;
  icon: string;
  url?: string;
  action?: () => void;
}

export const ResourcesScreen: React.FC<ResourcesScreenProps> = ({
  onProfileClick,
}) => {
  const [expandedContact, setExpandedContact] = useState<number | null>(null);

  const emergencyContacts: EmergencyContact[] = [
    {
      id: 1,
      name: "Горячая линия психологической помощи",
      phone: "8-800-700-06-00",
      icon: "phone",
      primary: true,
    },
    {
      id: 2,
      name: "Кризисный центр для ветеранов",
      phone: "8-800-600-60-09",
      icon: "account-group",
      whatsapp: "+78006006009",
      telegram: "@veteran_support",
    },
    {
      id: 3,
      name: "Горячая линия",
      name2: "для участников боевых действий",
      phone: "8-495-109-03-90",
      icon: "account",
      whatsapp: "+74951090390",
    },
  ];
  const router = useRouter();

  const handleBreathingPress = () => {
    router.push('/(tabs)/techniques?category=breathing');
  };

  const handleMeditationPress= () => {
    router.push('/(tabs)/techniques?category=meditation');
  };

  const handleVisualizationPress = () => {
    router.push('/(tabs)/techniques?category=visualization');
  };
  const resources: Resource[] = [
    {
      id: 1,
      title: "Информация о ПТСР",
      description: "Симптомы, причины и методы лечения",
      icon: "book-open-variant",
      // url: "https://example.com/ptsd-info",
      action: () => Alert.alert("Информация о ПТСР", "Эта функция скоро будет доступна!"),
    },
    {
      id: 2,
      title: "Группы поддержки",
      description: "Онлайн и офлайн встречи с другими ветеранами",
      icon: "account-group",
      // url: "https://example.com/support-groups",
      action: () => Alert.alert("Группа поддержки", "Эта функция скоро будет доступна!"),
    },
    {
      id: 3,
      title: "Чат поддержки",
      description: "Анонимный чат с волонтерами-психологами",
      icon: "message-text",
      // url: "https://example.com/chat-support",
      action: () => Alert.alert("Чат поддержки", "Эта функция скоро будет доступна!"),
    },
    {
      id: 4,
      title: "Дыхательные упражнения",
      description: "Техники для быстрого снятия тревоги",
      icon: "meditation",
      action: () => Alert.alert("Дыхательные упражнения", "Эта функция скоро будет доступна!"),
    },
  ];

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => {
      Alert.alert("Ошибка", "Не удалось совершить звонок");
    });
  };

  const handleSMS = (phone: string) => {
    Linking.openURL(`sms:${phone}`).catch(() => {
      Alert.alert("Ошибка", "Не удалось открыть сообщения");
    });
  };

  const handleWhatsApp = (phone: string) => {
    Linking.openURL(`https://wa.me/${phone.replace(/\D/g, '')}`).catch(() => {
      Alert.alert("Ошибка", "Не удалось открыть WhatsApp");
    });
  };

  const handleTelegram = (username: string) => {
    Linking.openURL(`https://t.me/${username.replace('@', '')}`).catch(() => {
      Alert.alert("Ошибка", "Не удалось открыть Telegram");
    });
  };

  const handleResourcePress = (resource: Resource) => {
    if (resource.url) {
      Linking.openURL(resource.url).catch(() => {
        Alert.alert("Ошибка", "Не удалось открыть ссылку");
      });
    } else if (resource.action) {
      resource.action();
    }
  };

  const toggleContactExpansion = (id: number) => {
    setExpandedContact(expandedContact === id ? null : id);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <SupportMessage
          type="support"
          message="Обращение за помощью — это проявление силы, а не слабости. Вы не одни в этой борьбе."
        />

        {/* Экстренные контакты */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Экстренная помощь</Text>
          <MaterialCommunityIcons name="alert-circle" size={20} color="#EF4444" />
        </View>

        {emergencyContacts.map((contact) => (
          <View
            key={contact.id}
            style={[
              styles.contactCard,
              contact.primary && styles.contactPrimary,
            ]}
          >
            <TouchableOpacity
              onPress={() => toggleContactExpansion(contact.id)}
              style={styles.contactHeader}
            >
              <View style={styles.contactIcon}>
                <MaterialCommunityIcons
                  name={contact.icon as any}
                  size={22}
                  color={contact.primary ? "#10B981" : "#4F46E5"}
                />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                {contact.name2 && (
                  <Text style={styles.contactSub}>{contact.name2}</Text>
                )}
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <MaterialCommunityIcons
                name={expandedContact === contact.id ? "chevron-up" : "chevron-down"}
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>

            {expandedContact === contact.id && (
              <View style={styles.contactActions}>
                <View style={styles.actionRow}>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<MaterialCommunityIcons name="phone" size={16} color="#fff" />}
                    onClick={() => handleCall(contact.phone)}

                  >
                    Позвонить
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={
                      <MaterialCommunityIcons
                        name="message-text"
                        size={16}
                        color="#374151"
                      />
                    }
                    onClick={() => handleSMS(contact.phone)}

                  >
                    СМС
                  </Button>
                </View>

                {(contact.whatsapp || contact.telegram) && (
                  <View style={styles.actionRow}>
                    {contact.whatsapp && (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={
                          <MaterialCommunityIcons
                            name="whatsapp"
                            size={16}
                            color="#25D366"
                          />
                        }
                        onClick={() => handleWhatsApp(contact.whatsapp!)}
                      >
                        WhatsApp
                      </Button>
                    )}
                    {contact.telegram && (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<EvilIcons
                          name="sc-telegram"
                          size={16}
                          color="#0088CC" />
                        }
                        onClick={() => handleTelegram(contact.telegram!)}
                      >
                        Telegram
                      </Button>
                    )}
                  </View>
                )}
              </View>
            )}
          </View>
        ))}

        {/* Полезные ресурсы */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Полезные ресурсы</Text>
          <MaterialCommunityIcons name="book-open" size={20} color="#059669" />
        </View>

        {resources.map((resource) => (
          <TouchableOpacity
            key={resource.id}
            style={styles.resourceCard}
            onPress={() => handleResourcePress(resource)}
          >
            <View style={styles.resourceIcon}>
              <MaterialCommunityIcons
                name={resource.icon as any}
                size={22}
                color="#059669"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.resourceTitle}>{resource.title}</Text>
              <Text style={styles.resourceDesc}>{resource.description}</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        ))}

        {/* Быстрый доступ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Быстрый доступ</Text>
          <MaterialCommunityIcons name="lightning-bolt" size={20} color="#F59E0B" />
        </View>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={handleBreathingPress}
          >
            <Feather name="wind" size={24} color="#4F46E5" />
            <Text style={styles.quickActionText}>Дыхание</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={handleMeditationPress}
          >
            <MaterialCommunityIcons name="meditation" size={24} color="#059669" />
            <Text style={styles.quickActionText}>Медитация</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={handleVisualizationPress}
          >
            <MaterialCommunityIcons name="weather-sunny" size={24} color="#DC2626" />
            <Text style={styles.quickActionText}>Визуал</Text>
          </TouchableOpacity>
        </View>
      </ScrollView >
    </View >
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  content: { padding: 20 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827"
  },

  contactCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  contactPrimary: {
    borderLeftWidth: 4,
    borderLeftColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  contactHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
    marginRight: 12,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  contactSub: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "500",
  },
  contactActions: {
    marginTop: 12,
    gap: 8,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },

  resourceCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  resourceDesc: {
    fontSize: 12,
    color: "#6B7280"
  },

  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  quickAction: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#374151",
    marginTop: 8,
    textAlign: "center",
  },
});

export default ResourcesScreen;