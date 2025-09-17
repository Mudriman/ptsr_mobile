import { SupportMessage } from "@/components/SupportMessage";
import { StateButton } from "@/components/ui/StateButton";
import { states } from "@/lib/data";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const SosScreen = () => {
  const router = useRouter();

  const handleStateSelect = (stateType: string) => {
    router.push({
      pathname: `/protocols/[id]`,
      params: { id: stateType}
    });
  };


  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 40
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Сообщение поддержки */}
        <SupportMessage
          type="support"
          message="Вы не одни. Мы здесь, чтобы помочь вам справиться с трудным моментом."
        />

        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          textAlign: 'center',
          marginVertical: 12,
          color: '#111827',
          lineHeight: 36,
        }}>
          Как вы себя чувствуете?
        </Text>

        {/* Кнопка SOS */}
        <TouchableOpacity
          style={{
            width: '100%',
            paddingVertical: 20,
            borderRadius: 20,
            marginBottom: 32,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#DC2626',
            shadowColor: '#DC2626',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
          onPress={() => handleStateSelect("panic")}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="heart-pulse" size={28} color="#FFFFFF" />
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#FFFFFF',
            marginLeft: 12,
          }}>
            Мне сейчас плохо
          </Text>
        </TouchableOpacity>

        {/* Состояния */}
        <Text style={{
          fontSize: 20,
          fontWeight: '600',
          color: '#374151',
          marginBottom: 16,
          marginTop: 8,
        }}>
          Выберите состояние:
        </Text>

        {states.map((state) => (
          <StateButton
            key={state.title}
            title={state.title}
            description={state.description}
            iconName={state.iconName}
            color={state.color}
            onPress={() => handleStateSelect(state.protocolId)}
          />
        ))}

      </ScrollView>
    </View>
  );
}

export default SosScreen;