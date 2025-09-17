import { SupportMessage } from "@/components/SupportMessage";
import { CategoryFilter } from "@/components/ui/TechniquesFilter";
import { techniques, type Technique, type TechniqueID } from "@/lib/data";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TechniquesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<TechniqueID[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Все" },
    { id: "breathing", label: "Дыхание" },
    { id: "meditation", label: "Медитация" },
    { id: "emergency", label: "Срочно" },
  ];

  // Фильтруем techniques и исключаем selfPraise
  const tools: Technique[] = Object.values(techniques)
    .filter(technique => technique.id !== "selfPraise");

  const toggleFavorite = (id: TechniqueID) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleToolPress = (toolId: TechniqueID) => {
    router.push({
      pathname: '/techniques/[id]',
      params: { id: toolId }
    });
  };

  const displayTools =
    selectedCategory === "all"
      ? tools
      : tools.filter(t => t.category === selectedCategory);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <SupportMessage
          type="success"
          message="Эти техники уже в базе, можно выбрать любую."
        />

        {/* Фильтры по категориям */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {displayTools.map(tool => (
          <TouchableOpacity
            key={tool.id}
            onPress={() => handleToolPress(tool.id as TechniqueID)}
          >
            <ToolCard
              tool={tool}
              isFavorite={favorites.includes(tool.id as TechniqueID)}
              onToggleFavorite={toggleFavorite}
            />
          </TouchableOpacity>
        ))}

        {displayTools.length === 0 && (
          <View style={styles.emptyState}>
            <Text>Ничего не найдено</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// Обновляем пропсы компонента ToolCard
const ToolCard: React.FC<{
  tool: Technique;
  isFavorite: boolean;
  onToggleFavorite: (id: TechniqueID) => void;
}> = ({ tool, isFavorite, onToggleFavorite }) => {
  return (
    <View style={styles.toolCard}>
      <View style={styles.iconBox}>
        <MaterialCommunityIcons
          name={tool.icon as any}
          size={26}
          color="#2563EB"
        />
      </View>
      <View style={styles.toolText}>
        <Text style={styles.toolName}>{tool.title}</Text>
        <Text style={styles.toolDescription}>{tool.description}</Text>
        {tool.duration && (
          <Text style={styles.toolMeta}>⏱ {tool.duration}</Text>
        )}
        {tool.difficulty && (
          <Text style={styles.toolMeta}>
            Сложность: {tool.difficulty === "easy" ? "легкая" : tool.difficulty === "medium" ? "средняя" : "сложная"}
          </Text>
        )}
      </View>
      <TouchableOpacity onPress={() => onToggleFavorite(tool.id as TechniqueID)}>
        <AntDesign
          name={isFavorite ? "star" : "staro"}
          size={20}
          color={isFavorite ? "#F59E0B" : "#D1D5DB"}
        />
      </TouchableOpacity>
    </View>
  );
};

// Стили остаются без изменений
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  content: { padding: 16 },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
  },
  categoryButtonActive: {
    backgroundColor: "#2563EB",
  },
  categoryText: {
    fontSize: 12,
    color: "#374151",
  },
  categoryTextActive: {
    color: "white",
  },
  toolCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#DBEAFE",
  },
  toolText: { flex: 1 },
  toolName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  toolDescription: { fontSize: 13, color: "#6B7280", marginBottom: 4 },
  toolMeta: { fontSize: 12, color: "#9CA3AF" },
  emptyState: { alignItems: "center", marginTop: 40 },
});