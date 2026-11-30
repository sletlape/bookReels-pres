import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';

const NotesScreen = () => {
  const notes = [
    {
      id: 1,
      book: "The Alchemist by Paulo Coelho",
      text: "This part about personal legends really resonates with...",
      page: "Part One, Page 12",
      time: "3 hours ago"
    },
    {
      id: 2,
      book: "Sapiens by Yuval Noah Harari",
      text: "The cognitive revolution is a fascinating concept. It's amazing how...",
      page: "Chapter 1, Page 3",
      time: "2 days ago"
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity><Icon name="search" /></TouchableOpacity>
        <Text style={styles.headerTitle}>My Notes</Text>
        <TouchableOpacity><Icon name="more_vert" /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {notes.map(note => (
          <View key={note.id} style={styles.noteCard}>
            <View style={styles.noteMain}>
              <View style={styles.iconBox}>
                <Icon name="auto_stories" color={COLORS.primary} />
              </View>
              <View style={styles.noteInfo}>
                <Text style={styles.bookTitle}>{note.book}</Text>
                <Text style={styles.noteText}>{note.text}</Text>
                <Text style={styles.pageInfo}>{note.page}</Text>
                <Text style={styles.timeText}>Created {note.time}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Icon name="edit" size={20} color={COLORS.text.secondaryDark} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Icon name="add" size={30} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.dark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.medium,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
  content: {
    padding: SIZES.medium,
  },
  noteCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.medium,
    marginBottom: SIZES.medium,
    justifyContent: 'space-between',
  },
  noteMain: {
    flex: 1,
    flexDirection: 'row',
    gap: SIZES.medium,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: 'rgba(234, 40, 49, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteInfo: {
    flex: 1,
  },
  bookTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  noteText: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
    marginBottom: 2,
  },
  pageInfo: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
  },
  timeText: {
    color: COLORS.slate[500],
    fontSize: 12,
    marginTop: 4,
  },
  editBtn: {
    padding: 4,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 40,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default NotesScreen;
