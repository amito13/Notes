import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "./ThemeContext";

const Addition = ({ notes, setNotes }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [task, setTask] = React.useState("");

  const handleAddNote = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    const trimmedTask = task.trim();

    if (!trimmedTitle || !trimmedContent || !trimmedTask) {
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title: trimmedTitle,
      content: trimmedContent,
      task: trimmedTask,
    };

    setNotes((prev) => [newNote, ...prev]);
    setTitle("");
    setContent("");
    setTask("");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 24}
      style={styles.wrapper}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.card,
          isDark ? styles.cardDark : styles.cardLight,
        ]}
      >
        <View style={[styles.accentBar, isDark && styles.accentBarDark]} />

        <Text style={[styles.eyebrow, isDark && styles.eyebrowDark]}>
          Quick add
        </Text>
        <Text style={[styles.title, isDark && styles.titleDark]}>
          Capture a new note
        </Text>
        <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>
          Keep the same clean theme while adding notes from the top of the page.
        </Text>

        <View>
          <TextInput
            placeholder="Enter title"
            placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
            value={title}
            onChangeText={setTitle}
            style={[
              styles.input,
              isDark ? styles.inputDark : styles.inputLight,
            ]}
          />
          <TextInput
            placeholder="Enter content"
            placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
            value={content}
            onChangeText={setContent}
            multiline
            style={[
              styles.input,
              styles.textArea,
              isDark ? styles.inputDark : styles.inputLight,
            ]}
          />
          <TextInput
            placeholder="Enter task"
            placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
            value={task}
            onChangeText={setTask}
            style={[
              styles.input,
              isDark ? styles.inputDark : styles.inputLight,
            ]}
          />
        </View>
        <Pressable
          onPress={handleAddNote}
          style={({ pressed }) => [
            styles.button,
            isDark ? styles.buttonDark : styles.buttonLight,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[styles.buttonText, isDark && styles.buttonTextDark]}>
            Add note
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Addition;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    padding: 18,
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  cardDark: {
    backgroundColor: "#000000",
    borderColor: "#f97316",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.42,
    shadowRadius: 22,
    elevation: 8,
  },
  accentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: "#2563eb",
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
  },
  accentBarDark: {
    backgroundColor: "#f97316",
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "#2563eb",
    fontWeight: "700",
    marginBottom: 8,
    marginLeft: 8,
  },
  eyebrowDark: {
    color: "#fb923c",
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 8,
    marginLeft: 8,
  },
  titleDark: {
    color: "#fff7ed",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#64748b",
    marginBottom: 16,
    marginLeft: 8,
  },
  subtitleDark: {
    color: "#d1d5db",
  },
  input: {
    marginLeft: 8,
    marginRight: 4,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    fontSize: 15,
  },
  inputLight: {
    backgroundColor: "#ffffff",
    color: "#0f172a",
    borderColor: "#dbe4f0",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 18,
    elevation: 3,
  },
  inputDark: {
    backgroundColor: "#000000",
    color: "#fff7ed",
    borderColor: "#f97316",
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  button: {
    marginLeft: 8,
    marginTop: 4,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  buttonLight: {
    backgroundColor: "#2563eb",
  },
  buttonDark: {
    backgroundColor: "#f97316",
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
  },
  buttonTextDark: {
    color: "#000000",
  },
});
