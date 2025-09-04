import { Tabs } from 'expo-router';
import React from 'react';

import { Foundation, MaterialIcons, Octicons } from '@expo/vector-icons'; 

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
           backgroundColor: 'white',
        }
      }}>
        <Tabs.Screen
        name="HomeStack"
        options={{
          title: 'Главная',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'История',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="history" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="help"
        options={{
          title: 'Помощь',
          tabBarIcon: ({ color, size }) => (
            <Octicons name="question" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="techniques"
        options={{
          title: 'Техники',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="psychology" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
