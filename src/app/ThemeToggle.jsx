import { Pressable, StyleSheet, Text } from "react-native";
import { useTheme } from "./ThemeContext";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Pressable
      onPress={() => setTheme(isDark ? "light" : "dark")}
      style={({ pressed }) => [
        styles.button,
        isDark ? styles.darkBtn : styles.lightBtn,
        pressed && styles.pressed,
      ]}
      accessibilityLabel={
        isDark ? "Switch to light theme" : "Switch to dark theme"
      }
    >
      <Text style={styles.emoji}>{isDark ? "🌙" : "☀️"}</Text>
    </Pressable>
  );
};

export default ThemeToggle;

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 1000,
  },
  lightBtn: {
    backgroundColor: "#ffffff",
  },
  darkBtn: {
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#f97316",
  },
  emoji: {
    fontSize: 20,
  },
  pressed: {
    opacity: 0.8,
  },
});
