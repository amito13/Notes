import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "./ThemeContext";

const NoteCard = ({ notes }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [expandedNoteId, setExpandedNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleNotes, setVisibleNotes] = useState(notes);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setVisibleNotes(notes);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    setVisibleNotes(
      notes.filter(
        (note) =>
          note.title.toLowerCase().includes(lowerQuery) ||
          note.content.toLowerCase().includes(lowerQuery) ||
          note.task.toLowerCase().includes(lowerQuery),
      ),
    );
  }, [notes, searchQuery]);

  const noteCountLabel = `${visibleNotes.length} note${visibleNotes.length === 1 ? "" : "s"}`;

  const handleSearch = (query) => {
    setSearchQuery(query);
    setExpandedNoteId(null);

    if (query.trim() === "") {
      setVisibleNotes(notes);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const filteredNotes = notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerQuery) ||
        note.content.toLowerCase().includes(lowerQuery) ||
        note.task.toLowerCase().includes(lowerQuery),
    );

    setVisibleNotes(filteredNotes);
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <TextInput
        placeholder="Search notes..."
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        style={[styles.searchInput, isDark && styles.searchInputDark]}
        value={searchQuery}
        onChangeText={handleSearch}
      />

      <View style={styles.metaRow}>
        <Text style={[styles.metaLabel, isDark && styles.metaLabelDark]}>
          {noteCountLabel}
        </Text>
        <Text style={[styles.metaHint, isDark && styles.metaHintDark]}>
          Tap a card to expand the note
        </Text>
      </View>

      <FlatList
        data={visibleNotes}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={[styles.emptyState, isDark && styles.emptyStateDark]}>
            <Text style={[styles.emptyTitle, isDark && styles.emptyTitleDark]}>
              No matching notes
            </Text>
            <Text style={[styles.emptyText, isDark && styles.emptyTextDark]}>
              Try a different keyword or clear the search to see all notes.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isExpanded = expandedNoteId === item.id;

          return (
            <Pressable
              onPress={() => setExpandedNoteId(isExpanded ? null : item.id)}
              style={({ pressed }) => [
                styles.card,
                isDark ? styles.cardDark : styles.cardLight,
                pressed && styles.cardPressed,
              ]}
            >
              <View
                style={[styles.accentBar, isDark && styles.accentBarDark]}
              />

              <View style={styles.cardHeader}>
                <View style={styles.cardTitleGroup}>
                  <Text style={[styles.title, isDark && styles.titleDark]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[styles.taskPill, isDark && styles.taskPillDark]}
                  >
                    {item.task}
                  </Text>
                </View>
                <View
                  style={[styles.statusDot, isDark && styles.statusDotDark]}
                />
              </View>

              <Text
                numberOfLines={isExpanded ? undefined : 3}
                style={[styles.content, isDark && styles.contentDark]}
              >
                {item.content}
              </Text>

              <View style={styles.cardFooter}>
                <Text
                  style={[styles.footerText, isDark && styles.footerTextDark]}
                >
                  {isExpanded ? "Hide details" : "Tap for details"}
                </Text>
                <Text style={[styles.chevron, isDark && styles.chevronDark]}>
                  {isExpanded ? "−" : "+"}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    backgroundColor: "#f8fafc",
  },
  containerDark: {
    backgroundColor: "#000000",
  },
  heroBlock: {
    marginBottom: 14,
    padding: 18,
    borderRadius: 24,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  heroBlockDark: {
    backgroundColor: "#000000",
    borderColor: "#f97316",
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "#2563eb",
    fontWeight: "700",
    marginBottom: 10,
  },
  eyebrowDark: {
    color: "#fb923c",
  },
  heroTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 10,
  },
  heroTitleDark: {
    color: "#fff7ed",
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#64748b",
  },
  heroSubtitleDark: {
    color: "#d1d5db",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    color: "#0f172a",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#dbe4f0",
    fontSize: 15,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 18,
    elevation: 3,
  },
  searchInputDark: {
    backgroundColor: "#000000",
    color: "#fff7ed",
    borderColor: "#f97316",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  metaLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
  },
  metaLabelDark: {
    color: "#fff7ed",
  },
  metaHint: {
    fontSize: 12,
    color: "#64748b",
  },
  metaHintDark: {
    color: "#fb923c",
  },
  listContent: {
    paddingBottom: 28,
  },
  emptyState: {
    marginTop: 18,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
  },
  emptyStateDark: {
    backgroundColor: "#0b0b0b",
    borderColor: "#f97316",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  emptyTitleDark: {
    color: "#fff7ed",
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#64748b",
    textAlign: "center",
  },
  emptyTextDark: {
    color: "#d1d5db",
  },
  card: {
    overflow: "hidden",
    padding: 18,
    borderRadius: 24,
    marginBottom: 14,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
  },
  cardLight: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  cardDark: {
    backgroundColor: "#0b0b0b",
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginLeft: 8,
    marginBottom: 12,
  },
  cardTitleGroup: {
    flex: 1,
    paddingRight: 12,
  },
  statusDot: {
    width: 11,
    height: 11,
    borderRadius: 999,
    backgroundColor: "#22c55e",
    marginTop: 5,
  },
  statusDotDark: {
    backgroundColor: "#fb923c",
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 8,
  },
  titleDark: {
    color: "#fff7ed",
  },
  content: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 22,
  },
  contentDark: {
    color: "#d1d5db",
  },
  taskPill: {
    alignSelf: "flex-start",
    fontSize: 11,
    fontWeight: "700",
    color: "#2563eb",
    backgroundColor: "#dbeafe",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  taskPillDark: {
    color: "#fff7ed",
    backgroundColor: "#f97316",
  },
  cardFooter: {
    marginTop: 16,
    marginLeft: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2563eb",
  },
  footerTextDark: {
    color: "#fb923c",
  },
  chevron: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2563eb",
    marginTop: -2,
  },
  chevronDark: {
    color: "#fb923c",
  },
});

export default NoteCard;
