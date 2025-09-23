import { MaterialIcons, Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { useColorScheme, View } from "react-native";

export default function TabLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? "#111827" : "#ffffff",
          shadowColor: "transparent",
          elevation: 0,
        },
        headerTintColor: isDark ? "#f9fafb" : "#111827",
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 18,
        },
        headerTitleAlign: "center",

        tabBarShowLabel: false,
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: isDark ? "#6b7280" : "#9CA3AF",

        tabBarStyle: {
          backgroundColor: isDark ? "#1f2937" : "#ffffff",
          // position: "absolute",
          borderTopWidth: 0,
          marginHorizontal: 16,
          marginBottom: 12,
          borderRadius: 16,
          height: 64,
          paddingBottom: 6,
          paddingTop: 6,
          shadowColor: "#000",
          shadowOpacity: 0.06,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Главная",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialIcons name="home" size={26} color={color} />
              {focused && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color, marginTop: 4 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "История",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialIcons name="history" size={26} color={color} />
              {focused && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color, marginTop: 4 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="techniques"
        options={{
          title: "Техники",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialIcons name="psychology" size={26} color={color} />
              {focused && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color, marginTop: 4 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="help"
        options={{
          title: "Помощь",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Octicons name="question" size={24} color={color} />
              {focused && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color, marginTop: 4 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Профиль",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialIcons name="person" size={26} color={color} />
              {focused && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color, marginTop: 4 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen name="techniques/[id]" options={{ href: null }} />
      <Tabs.Screen name="protocols/[id]" options={{ href: null }} />
    </Tabs>
  );
}