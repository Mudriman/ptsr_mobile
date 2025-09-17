import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

interface StateButtonProps {
  title: string;
  description: string;
  iconName: string;
  color: string;
  onPress: () => void;
}

export const StateButton = ({ 
    title, 
    description, 
    iconName, 
    color, 
    onPress 
  }: StateButtonProps) => (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F3F4F6',
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={{
        width: 52,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
        backgroundColor: color + '20', // 20% opacity
        marginRight: 16,
      }}>
        <MaterialCommunityIcons name={iconName as any} size={28} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: '#1F2937',
          marginBottom: 4,
        }}>
          {title}
        </Text>
        <Text style={{
          fontSize: 14,
          color: '#6B7280',
          lineHeight: 20,
        }}>
          {description}
        </Text>
      </View>
      <MaterialCommunityIcons
        name="chevron-right" 
        size={24} 
        color="#9CA3AF" 
      />
    </TouchableOpacity>
  );