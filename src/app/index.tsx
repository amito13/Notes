import React from "react";
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import Addition from "./Addition";
import NoteCard from "./NoteCard";
import { useTheme } from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";

const DEFAULT_NOTES = [
  {
    id: 1,
    title: "Hackathon UI Design",
    content:
      "Complete the Figma wireframe for the college hackathon project before Friday.",
    task: "Hackathon Design",
  },
  {
    id: 2,
    content: "Build a notes app using FlatList, TextInput, and Theme Toggle.",
    task: "Mobile Dev Assignment",
  },
  {
    id: 3,
    title: "DSA Practice",
    content: "Solve 5 array questions and revise binary search concepts.",
    task: "DSA Practice",
  },
  {
    id: 4,
    title: "Backend API Work",
    content:
      "Connect PostgreSQL database with Express server using Drizzle ORM.",
    task: "Backend Development",
  },
  {
    id: 5,
    title: "UI Improvements",
    content: "Add animations, shadows, and dark mode support to the app cards.",
    task: "Frontend Enhancement",
  },
  {
    id: 6,
    title: "College Presentation",
    content:
      "Prepare slides for Digital Electronics presentation on registers.",
    task: "Presentation Work",
  },
  {
    id: 7,
    title: "Meeting Reminder",
    content: "Team meeting at 6 PM to discuss hackathon project progress.",
    task: "Team Coordination",
  },
  {
    id: 8,
    title: "Fitness Goal",
    content: "Go for a 30-minute walk and maintain daily water intake.",
    task: "Health Routine",
  },
  {
    id: 9,
    title: "Content Ideas",
    content:
      "Research motivational quote ideas for Instagram reels and shorts.",
    task: "Social Media Content",
  },
  {
    id: 10,
    title: "Deployment Task",
    content: "Deploy backend server on Render and test API endpoints.",
    task: "Project Deployment",
  },
];
export default function Index() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = isDark ? "#000000" : "#f8fafc";
  const [notes, setNotes] = React.useState(DEFAULT_NOTES);
  const [showAddition, setShowAddition] = React.useState(false);

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={bg}
      />
      <ThemeToggle />
    

      <View style={[styles.switchCard, isDark && styles.switchCardDark]}>
        <View>
          <Text style={[styles.switchLabel, isDark && styles.switchLabelDark]}>
            {showAddition ? "Add note page" : "Notes page"}
          </Text>
          <Text style={[styles.switchHint, isDark && styles.switchHintDark]}>
            Turn it on for the addition screen, off for notes.
          </Text>
        </View>
        <Switch
          value={showAddition}
          onValueChange={setShowAddition}
          trackColor={{ false: "#cbd5e1", true: "#f97316" }}
          thumbColor={showAddition ? "#ffffff" : "#ffffff"}
          ios_backgroundColor="#cbd5e1"
        />
      </View>

      {showAddition ?    <ImageBackground
          source={{ uri: "https://docs.chaicode.com/_astro/chai-gray.BsQ6Sk6A_Z2kh8Da.webp" }}
          style={styles.additionBg}
          imageStyle={styles.additionBgImage}
          resizeMode="cover"
        >
          <Addition notes={notes} setNotes={setNotes} />
          
        </ImageBackground>  : (
        <NoteCard notes={notes} />
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "stretch",
    paddingTop: 20,
  },
  switchCard: {
    marginHorizontal: 16,
    marginTop: 52,
    marginBottom: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchCardDark: {
    backgroundColor: "#000000",
    borderColor: "#f97316",
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 4,
  },
  switchLabelDark: {
    color: "#fff7ed",
  },
  switchHint: {
    fontSize: 12,
    color: "#64748b",
  },
  switchHintDark: {
    color: "#d1d5db",
  },
  additionBg: {
    flex: 1,
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 204,
    overflow: "visible",
  },
  additionBgImage: {
    opacity: 0.16,
  },
});
