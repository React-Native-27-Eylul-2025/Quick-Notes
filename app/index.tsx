import { NoteItem } from "@/components/NoteItem";
import { EmptyList } from "@/components/Views/EmptyList";
import { useNote } from "@/store/noteStore";
import { FlatList, StyleSheet } from "react-native";
export default function AllNotesScreen() {
  const { notes } = useNote();

  return (
    <FlatList
      contentInsetAdjustmentBehavior="automatic"
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      data={notes}
      renderItem={({ item }) => {
        return <NoteItem note={item} />;
      }}
      ListEmptyComponent={<EmptyList />}
    />
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#e9e9e9ff" },
  contentContainer: { flex: 1, padding: 16 },
});
