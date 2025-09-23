// app/(tabs)/techniques/index.tsx
import { SupportMessage } from "@/components/SupportMessage";
import { CategoryFilter } from "@/components/ui/TechniquesFilter";
import { techniques, type Technique, type TechniqueID } from "@/lib/data";
import { useFavoritesStore } from "@/store/favoritesStore";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TechniquesScreen() {
  const router = useRouter();
  const { category } = useLocalSearchParams(); // Получаем параметр из URL
  const [selectedCategory, setSelectedCategory] = useState<string>(
    (category as string) || "all" // Используем переданную категорию или "all"
  );
  const [showFavorites, setShowFavorites] = useState(false);
  
  useEffect(() => {
    if (category) {
      setSelectedCategory(category as string);
    }
  }, [category]);

  const { favorites, toggleFavorite, loadFavorites } = useFavoritesStore();

  const categories = [
    { id: "all", label: "Все" },
    { id: "breathing", label: "Дыхание" },
    { id: "meditation", label: "Медитация" },
    { id: "visualization", label: "Визуализация" },
    { id: "grounding", label: "Заземление" },
  ];

  const tools: Technique[] = Object.values(techniques);

  let displayTools =
    selectedCategory === "all"
      ? tools
      : tools.filter((t) => t.category === selectedCategory);

  if (showFavorites) {
    displayTools = displayTools.filter((t) =>
      favorites.includes(t.id as TechniqueID)
    );
  }

   useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const handleToolPress = (toolId: TechniqueID) => {
    router.push({
      pathname: "/techniques/[id]",
      params: { id: toolId },
    });
  };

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

        {/* Переключатель избранного */}
        <TouchableOpacity
          style={[styles.favToggle, showFavorites && styles.favToggleActive]}
          onPress={() => setShowFavorites((prev) => !prev)}
        >
          <AntDesign
            name="star"
            size={14}
            color={showFavorites ? "#F59E0B" : "#6B7280"}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[
              styles.favToggleText,
              showFavorites && styles.favToggleTextActive,
            ]}
          >
            {showFavorites ? "Показать все" : "Только избранные"}
          </Text>
        </TouchableOpacity>

        {/* Список техник */}
        {displayTools.map((tool) => (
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
            <Text style={styles.emptyText}>
              {showFavorites
                ? "Нет избранных техник"
                : "Ничего не найдено по фильтру"}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// Карточка техники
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
          size={28}
          color="#2563EB"
        />
      </View>
      <View style={styles.toolText}>
        <Text style={styles.toolName}>{tool.title}</Text>
        <Text style={styles.toolDescription} numberOfLines={2}>
          {tool.description}
        </Text>
        <View style={styles.metaRow}>
          {tool.duration && (
            <Text style={styles.toolMeta}>⏱ {tool.duration}</Text>
          )}
          {tool.difficulty && (
            <Text style={styles.toolMeta}>
              •{" "}
              {tool.difficulty === "easy"
                ? "Легкая"
                : tool.difficulty === "medium"
                ? "Средняя"
                : "Сложная"}
            </Text>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={styles.favButton}
        onPress={() => onToggleFavorite(tool.id as TechniqueID)}
      >
        <AntDesign
          name={isFavorite ? "star" : "staro"}
          size={22}
          color={isFavorite ? "#F59E0B" : "#D1D5DB"}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  content: { padding: 20 },
  favToggle: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
    marginBottom: 16,
  },
  favToggleActive: {
    backgroundColor: "#FEF3C7",
  },
  favToggleText: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
  favToggleTextActive: {
    color: "#B45309",
  },
  toolCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#DBEAFE",
  },
  toolText: { flex: 1 },
  toolName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  toolDescription: { fontSize: 13, color: "#6B7280", marginBottom: 4 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  toolMeta: { fontSize: 12, color: "#9CA3AF" },
  favButton: { padding: 4 },
  emptyState: { alignItems: "center", marginTop: 40 },
  emptyText: { fontSize: 14, color: "#6B7280" },
});
