import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface TechniqueIntroProps {
  title: string;
  description?: string;
  onStart: () => void;
}

export const TechniqueIntro: React.FC<TechniqueIntroProps> = ({
  title,
  description,
  onStart,
}) => {
  return (
    <View style={{ alignItems: "center", padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        {title}
      </Text>
      {description && (
        <Text
          style={{
            fontSize: 14,
            color: "#6B7280",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {description}
        </Text>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: "#4F46E5",
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 20,
        }}
        onPress={onStart}
      >
        <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
          Начать
        </Text>
      </TouchableOpacity>
    </View>
  );
};
