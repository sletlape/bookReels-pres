import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Header from '../components/Header';
import Icon from '../components/Icon';

const ReadScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profilePic}>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcZqJeju-jpV1b7jEr7LkmFI7bPvA_mFjQmQtQjKBu2ZGTHImnbGeq0-nElp1xoozxkfXvyiYIvuPLQdruZ1uJIRJnVjv5UHSuKT0fpwi9knNwn2RFBaxEl7NyJ0wUYyxeq5ASmjlek4DI5NVWWFIdzoyiY5OlDaX7Su3LvrkmZAkX5YSq0uAVuKFyC1ti84gLjm23i900Mat-cVfZeCM4Z_D2-8NmqAsEphkerB0pHOsV9JOvCb1tpr_ImJr2WiE_MMT0ZpEoyMAJ' }}
            style={styles.image}
          />
        </View>
        <Text style={styles.logoText}>ReadStream</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="notifications" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView stickyHeaderIndices={[1]} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Your Streak</Text>
              <Text style={styles.statValue}>🔥 15 days</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Currently Reading</Text>
              <Text style={styles.statValue}>'The Martian'</Text>
            </View>
          </View>
          <View style={styles.goalSection}>
            <Text style={styles.goalLabel}>Daily Goal</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progress, { width: '75%' }]} />
            </View>
          </View>
        </View>

        <View style={styles.feedContainer}>
          <View style={styles.card}>
            <Text style={styles.bookTitle}>'The Martian' by Andy Weir, Chapter 3</Text>
            <Text style={styles.bookContent}>
              LOG ENTRY: SOL 6{'\n\n'}
              I'm pretty much fucked.{'\n\n'}
              That's my considered opinion. Fucked.{'\n\n'}
              Six days into what should be a thirty-one-sol mission, and I'm stranded. I'm the only human being on the entire planet. My crewmates escaped the MAV and are on their way back to Hermes. I have no way of contacting them or Earth. Everyone thinks I'm dead. I'm in a Hab designed to last thirty-one days.
            </Text>
            
            <View style={styles.interactionBar}>
              <View style={styles.interactionItem}>
                <TouchableOpacity style={styles.circleButton}>
                  <Icon name="favorite" color={COLORS.primary} size={24} />
                </TouchableOpacity>
                <Text style={styles.interactionCount}>1.2k</Text>
              </View>
              <View style={styles.interactionItem}>
                <TouchableOpacity style={styles.circleButton} onPress={() => navigation.navigate('Comments')}>
                  <Icon name="chat_bubble" size={24} />
                </TouchableOpacity>
                <Text style={styles.interactionCount}>243</Text>
              </View>
              <View style={styles.interactionItem}>
                <TouchableOpacity style={styles.circleButton} onPress={() => navigation.navigate('Bookmarks')}>
                  <Icon name="bookmark" size={24} />
                </TouchableOpacity>
                <Text style={styles.interactionCount}>87</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.swipeIndicator} onPress={() => navigation.navigate('Quiz')}>
        <Icon name="keyboard_double_arrow_up" size={24} color={COLORS.text.secondaryDark} />
        <Text style={styles.swipeText}>Swipe Up</Text>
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
    padding: SIZES.medium,
    justifyContent: 'space-between',
  },
  profilePic: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  logoText: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontFamily: FONTS.display,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsContainer: {
    padding: SIZES.medium,
    backgroundColor: COLORS.background.dark,
  },
  statRow: {
    flexDirection: 'row',
    gap: SIZES.medium,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.background.card,
    padding: SIZES.medium,
    borderRadius: SIZES.radiusLg,
  },
  statLabel: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  goalSection: {
    marginTop: SIZES.medium,
  },
  goalLabel: {
    color: COLORS.white,
    fontSize: 14,
    marginBottom: SIZES.base,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.slate[800],
    borderRadius: 4,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  feedContainer: {
    padding: SIZES.medium,
    height: 600, // For mock scroll/snap effect
  },
  card: {
    flex: 1,
  },
  bookTitle: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
    marginBottom: SIZES.medium,
  },
  bookContent: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.body,
    lineHeight: 28,
  },
  interactionBar: {
    position: 'absolute',
    right: 0,
    bottom: 40,
    gap: SIZES.medium,
  },
  interactionItem: {
    alignItems: 'center',
    gap: 4,
  },
  circleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  interactionCount: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  swipeIndicator: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    alignItems: 'center',
    opacity: 0.7,
  },
  swipeText: {
    color: COLORS.text.secondaryDark,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});

export default ReadScreen;
