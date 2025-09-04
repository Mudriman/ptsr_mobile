import { states } from "@/lib/data";
import { Stack } from "expo-router";

interface ProtocolScreenParams {
  state?: string;
}

export default function SosLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "SOS" }} />
       <Stack.Screen 
        name="protocol" 
        options={({ route }) => ({
          title: states.find((s) => s.type === (route.params as ProtocolScreenParams)?.state)?.title || "Протокол SOS",
          headerBackTitle: "Назад",
        })}
      />
    </Stack>
  );
}
