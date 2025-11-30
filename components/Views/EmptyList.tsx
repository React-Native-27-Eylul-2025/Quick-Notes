import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

export const EmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="warning-outline" size={24} color="#636363ff" />
        <Text style={styles.emptyText}>Henüz Hiç Not Yazılmamış</Text>
      </View>
    );
}

const styles = StyleSheet.create({
  emptyContainer: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#195c5dbe",
    borderRadius: 8,
    padding: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#636363ff",
    marginTop: 24,
  },
});