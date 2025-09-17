import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface TechniqueCompleteProps {
  message?: string;
  onRestart: () => void;
  onExit: () => void;
}

export const TechniqueComplete: React.FC<TechniqueCompleteProps> = ({
  message = "✅ Упражнение завершено!",
  onRestart,
  onExit,
}) => {
  return (
    <View style={{ alignItems: "center", padding: 20, marginTop: 40 }}>
      <Text
        style={{
          fontSize: 18,
          color: "#10B981",
          textAlign: "center",
          fontWeight: "600",
          marginBottom: 12,
        }}
      >
        {message}
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "#4F46E5",
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 20,
          marginBottom: 12,
        }}
        onPress={onRestart}
      >
        <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
          Повторить
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#6B7280",
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 20,
        }}
        onPress={onExit}
      >
        <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
          Выйти
        </Text>
      </TouchableOpacity>
    </View>
  );
};
