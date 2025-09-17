// components/profile/SettingsSection.tsx
import React from "react";
import { View, Text, TouchableOpacity, Switch, StyleSheet } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { SettingItem } from "@/lib/settingsData";

interface SettingsSectionProps {
  settings: SettingItem[];
  onSettingPress: (id: string) => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  settings,
  onSettingPress
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        <AntDesign name="setting" size={18} color="#4F46E5" /> Настройки
      </Text>
      
      <View style={styles.settingsList}>
        {settings.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.settingItem}
            onPress={() => onSettingPress(item.id)}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: item.color + '15' }]}>
                <AntDesign name={item.icon} size={18} color={item.color} />
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingDesc}>{item.description}</Text>
              </View>
            </View>
            
            {item.toggle ? (
              <Switch
                value={item.enabled}
                onValueChange={() => onSettingPress(item.id)}
                trackColor={{ true: item.color, false: "#D1D5DB" }}
                thumbColor="#FFFFFF"
              />
            ) : (
              <AntDesign name="right" size={18} color="#9CA3AF" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
    flexDirection: "row",
  },
  settingsList: { gap: 8 },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  settingDesc: {
    fontSize: 12,
    color: "#6B7280",
  },
});