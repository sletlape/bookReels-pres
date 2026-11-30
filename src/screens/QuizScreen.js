import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';
import CustomButton from '../components/CustomButton';

const QuizScreen = ({ navigation }) => {
  const options = [
    "Mechanical Engineer",
    "Botanist",
    "Geologist",
    "Systems Analyst"
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow_back" /></TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={styles.bookTitle}>THE MARTIAN</Text>
          <Text style={styles.chapterTitle}>Chapter 3 Quiz</Text>
        </View>
        <TouchableOpacity><Icon name="more_vert" /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.progressSection}>
          <View style={styles.progressInfo}>
            <Text style={styles.questionCount}>Question 4 of 10</Text>
            <Text style={styles.progressPercent}>40%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '40%' }]} />
          </View>
        </View>

        <Text style={styles.question}>
          What was Mark Watney's primary profession before becoming an astronaut?
        </Text>

        <View style={styles.optionsList}>
          {options.map((option, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.optionCard, index === 0 && styles.selectedOption]}
            >
              <View style={[styles.radio, index === 0 && styles.radioSelected]} />
              <Text style={[styles.optionText, index === 0 && styles.selectedOptionText]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actions}>
          <CustomButton title="Submit Answer" onPress={() => navigation.replace('QuizResults')} />
          <TouchableOpacity style={styles.skipBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(234, 40, 49, 0.2)',
  },
  headerTitle: {
    alignItems: 'center',
  },
  bookTitle: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1.2,
  },
  chapterTitle: {
    color: COLORS.text.secondaryDark,
    fontSize: 10,
  },
  content: {
    padding: SIZES.medium,
  },
  progressSection: {
    marginBottom: SIZES.extraLarge,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: SIZES.base,
  },
  questionCount: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  progressPercent: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  progressTrack: {
    height: 12,
    backgroundColor: 'rgba(234, 40, 49, 0.1)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  question: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: SIZES.extraLarge,
  },
  optionsList: {
    gap: SIZES.medium,
    marginBottom: SIZES.extraLarge,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.medium,
    borderWidth: 2,
    borderColor: 'rgba(234, 40, 49, 0.2)',
    borderRadius: SIZES.radiusLg,
    gap: SIZES.medium,
  },
  selectedOption: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(234, 40, 49, 0.05)',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.slate[700],
  },
  radioSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  selectedOptionText: {
    color: COLORS.primary,
  },
  actions: {
    gap: SIZES.medium,
    paddingBottom: SIZES.extraLarge,
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: SIZES.base,
  },
  skipText: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
    fontWeight: '500',
  },
});

export default QuizScreen;
