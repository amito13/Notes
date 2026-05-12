import { MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useTheme } from "./ThemeContext";

const SearchingBar = () => {
  const [search, setSearch] = useState("");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleSearch = () => {
    console.log("Searching for:", search);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.glassBar,
          isDark ? styles.glassBarDark : styles.glassBarLight,
        ]}
      >
        <Pressable onPress={handleSearch} style={styles.iconBtn}>
          <MaterialIcons
            name="search"
            size={20}
            color={isDark ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.6)"}
          />
        </Pressable>
        <TextInput
          placeholder="Search..."
          placeholderTextColor={
            isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)"
          }
          style={[styles.input, isDark ? styles.inputDark : styles.inputLight]}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />
      </View>
    </View>
  );
};

export default SearchingBar;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  glassBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  glassBarLight: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderColor: "rgba(255,255,255,0.25)",
  },
  glassBarDark: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderColor: "rgba(255,255,255,0.1)",
  },
  iconBtn: {
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
  inputLight: {
    color: "#000",
  },
  inputDark: {
    color: "#fff",
  },
});
