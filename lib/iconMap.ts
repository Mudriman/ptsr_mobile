import { MaterialCommunityIcons, MaterialIcons, Octicons } from "@expo/vector-icons";

export const iconMap = {
  scanHelper: { lib: MaterialCommunityIcons, name: "scanner" },
  earth: { lib: MaterialCommunityIcons, name: "earth" },
  flash: { lib: MaterialCommunityIcons, name: "flash" },
  weatherWindy: { lib: MaterialCommunityIcons, name: "weather-windy" },
  checkCircle: { lib: MaterialIcons, name: "check-circle" },
  question: { lib: Octicons, name: "question" },
  person: { lib: MaterialIcons, name: "person" },
  home: { lib: MaterialIcons, name: "home" },
  history: { lib: MaterialIcons, name: "history" },
  psychology: { lib: MaterialIcons, name: "psychology" },
} as const;

export type IconKey = keyof typeof iconMap;
