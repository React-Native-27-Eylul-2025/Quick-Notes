import { Note } from "@/store/noteStore";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";

export const NoteItem = ({note}: {note: Note}) => {
    const router = useRouter();
    return (
        <TouchableOpacity onPress={() => router.push(`/${note.id}`)}>
            <Text>{note.title}</Text>
        </TouchableOpacity>
    )
}