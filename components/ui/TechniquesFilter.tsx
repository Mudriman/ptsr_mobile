import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Category = { id: string; label: string };
type Props = {
  categories: Category[];
  selectedCategory: string;
  onSelect: (id: string) => void;
};

export const CategoryFilter: React.FC<Props> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <View style={styles.container}>
      {categories.map(cat => (
        <TouchableOpacity
          key={cat.id}
          style={[
            styles.button,
            selectedCategory === cat.id && styles.buttonActive
          ]}
          onPress={() => onSelect(cat.id)}
        >
          <Text
            style={[
              styles.text,
              selectedCategory === cat.id && styles.textActive
            ]}
          >
            {cat.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  button: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: "#E5E7EB" },
  buttonActive: { backgroundColor: "#2563EB" },
  text: { fontSize: 12, color: "#374151" },
  textActive: { color: "#fff" }
});
