import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export const SupportMessage = ({ type, message }: { type: "success" | "progress" | "support"; message: string }) => {
  const styles = {
    success: { backgroundColor: '#FFFBEB', borderLeftColor: '#F59E0B' },
    progress: { backgroundColor: '#EEF2FF', borderLeftColor: '#4F46E5' },
    support: { backgroundColor: '#FFF1F2', borderLeftColor: '#E11D48' },
  };

  const icons = {
    success: <FontAwesome name="star" size={20} color="#F59E0B" />,
    progress: <Ionicons name="shield-checkmark" size={20} color="#4F46E5" />,
    support: <MaterialIcons name="favorite" size={20} color="#E11D48" />,
  };

  return (
    <View style={{
      padding: 16,
      borderRadius: 12,
      borderLeftWidth: 4,
      marginBottom: 16,
      ...styles[type],
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ marginRight: 12 }}>{icons[type]}</View>
        <Text style={{ 
          fontSize: 14, 
          fontWeight: '500', 
          color: '#374151',
          flex: 1,
          lineHeight: 20 
        }}>
          {message}
        </Text>
      </View>
    </View>
  );
};
