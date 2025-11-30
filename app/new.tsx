import { useNote } from "@/store/noteStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Dimensions,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NewNoteScreen() {
  const { addNewNote } = useNote();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSave = () => {
    addNewNote(title, content);
    router.back();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView
        edges={["bottom"]}
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Not başlığı"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.multilineInput, styles.input]}
            placeholder="Bugün ..."
            multiline
            numberOfLines={12}
            value={content}
            onChangeText={setContent}
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Kaydet</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    gap: 24,
    flex: 1,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    borderRadius: 8,
  },
  multilineInput: {
    minHeight: Dimensions.get("screen").height * 0.3,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#195c5dff",
    padding: 14,
    borderRadius: 8,
    marginTop: 48,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
