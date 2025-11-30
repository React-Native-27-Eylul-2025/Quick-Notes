import { useNote } from "@/store/noteStore";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();
  const { getNoteById } = useNote();

  const note = getNoteById(id as string);

  return (
    <View>
      <Text>{note!.title}</Text>
      <Text>{note!.content}</Text>
    </View>
  );
}
