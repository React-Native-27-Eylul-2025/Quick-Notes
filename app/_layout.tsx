import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerTintColor: "#195c5dff",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Notlarım",
          headerRight: ({ tintColor }) => {
            return (
              <TouchableOpacity onPress={() => router.push("/new")}>
                <Ionicons name="add-circle-sharp" size={28} color={tintColor} />
              </TouchableOpacity>
            );
          },
          headerLargeTitleEnabled: true,
        }}
      />
      <Stack.Screen name="new" options={{ title: "Yeni Not" }} />
      <Stack.Screen name="[id]" options={{title: "Note Details"}} />
    </Stack>
  );
}
