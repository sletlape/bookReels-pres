import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';
import CustomButton from '../components/CustomButton';

const QuizResultsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="close" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz Results</Text>
        <TouchableOpacity><Icon name="share" /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.badgeContainer}>
            <Icon name="workspace_premium" color={COLORS.primary} size={40} />
          </View>
          <Text style={styles.title}>Quiz Complete!</Text>
          
          <View style={styles.progressCircle}>
             <View style={styles.progressInner}>
               <Text style={styles.scoreText}>8/10</Text>
               <Text style={styles.scoreLabel}>Correct</Text>
             </View>
          </View>
          
          <Text style={styles.levelText}>Master Reader Level</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="stars" color={COLORS.primary} />
            <Text style={styles.statLabel}>Points</Text>
            <Text style={styles.statValue}>80</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="target" color={COLORS.primary} />
            <Text style={styles.statLabel}>Accuracy</Text>
            <Text style={styles.statValue}>80%</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="timer" color={COLORS.primary} />
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>2:45</Text>
          </View>
        </View>

        <View style={styles.streakCard}>
          <View style={styles.streakInfo}>
            <View style={styles.streakIcon}>
              <Icon name="local_fire_department" />
            </View>
            <View>
              <Text style={styles.streakTitle}>12 Day Streak!</Text>
              <Text style={styles.streakSubtitle}>Keep it up, you're on fire.</Text>
            </View>
            <Text style={styles.streakBonus}>+1</Text>
          </View>
          <View style={styles.streakProgress}>
            <View style={[styles.streakDot, styles.streakDotActive]} />
            <View style={[styles.streakDot, styles.streakDotActive]} />
            <View style={[styles.streakDot, styles.streakDotActive]} />
            <View style={[styles.streakDot, styles.streakDotActive]} />
            <View style={styles.streakDot} />
            <View style={styles.streakDot} />
            <View style={styles.streakDot} />
          </View>
        </View>

        <View style={styles.actions}>
          <CustomButton title="Continue Reading" onPress={() => navigation.goBack()} />
          <CustomButton title="Retake Quiz" variant="outline" onPress={() => navigation.replace('Quiz')} />
        </View>
      </ScrollView>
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
  hero: {
    alignItems: 'center',
    paddingVertical: SIZES.extraLarge,
  },
  badgeContainer: {
    backgroundColor: 'rgba(234, 40, 49, 0.2)',
    padding: SIZES.medium,
    borderRadius: SIZES.radiusFull,
    marginBottom: SIZES.medium,
  },
  title: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: SIZES.extraLarge,
  },
  progressCircle: {
    width: 192,
    height: 192,
    borderRadius: 96,
    borderWidth: 8,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.extraLarge,
  },
  progressInner: {
    alignItems: 'center',
  },
  scoreText: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: 'bold',
  },
  scoreLabel: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
  },
  levelText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: SIZES.small,
    marginBottom: SIZES.extraLarge,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    padding: SIZES.medium,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.slate[800],
    alignItems: 'center',
  },
  statLabel: {
    color: COLORS.text.secondaryDark,
    fontSize: 10,
    marginVertical: 4,
  },
  statValue: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  streakCard: {
    backgroundColor: 'rgba(234, 40, 49, 0.1)',
    borderRadius: SIZES.radiusLg,
    padding: SIZES.medium,
    marginBottom: SIZES.extraLarge,
  },
  streakInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: SIZES.medium,
    borderRadius: SIZES.radiusLg,
    gap: SIZES.medium,
  },
  streakIcon: {
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 8,
  },
  streakTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  streakSubtitle: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
  },
  streakBonus: {
    marginLeft: 'auto',
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  streakProgress: {
    flexDirection: 'row',
    gap: SIZES.base,
    marginTop: SIZES.medium,
  },
  streakDot: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(234, 40, 49, 0.2)',
    borderRadius: 3,
  },
  streakDotActive: {
    backgroundColor: COLORS.primary,
  },
  actions: {
    gap: SIZES.medium,
    paddingBottom: 40,
  },
});

export default QuizResultsScreen;
