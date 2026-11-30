import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ImageBackground, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';
import CustomButton from '../components/CustomButton';

const DiscoverScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgAFaC616qGJh6DW6ZHDy3f9trUgOA9pFD1MhjfbVRsnq_fV21BGAuu747FCZusklkjKwE1O1bRydnJHXl_LUlGhw-X4M_ihFs4saTJlV8gzzTSESoXBfaPYQLjN7N09AApqwQZb5gH5u1OyTypYXZIFzrBeNs42GzHX0mEUwiuoNRHjeIoUjf5BukEMUjZjuEbqX4G6S8Z3BpAVFbEAcOEJcqHLakmQBeB7zR4Kru2jd-LToaM_bdEDh6iOklhyBS9M377-5uP2_x' }}
        style={styles.backgroundImage}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.topSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressItem, styles.activeProgress]} />
              <View style={styles.progressItem} />
              <View style={styles.progressItem} />
              <View style={styles.progressItem} />
              <View style={styles.progressItem} />
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <Icon name="bookmark" size={30} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Icon name="ios_share" size={30} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.bottomSection}>
            <View style={styles.bookInfo}>
              <Text style={styles.title}>The Midnight Library</Text>
              <Text style={styles.author}>By Matt Haig</Text>
            </View>
            <View style={styles.actions}>
              <CustomButton title="Start Reading" onPress={() => navigation.navigate('Read')} />
              <TouchableOpacity style={styles.detailsBtn}>
                <Icon name="info" size={20} color="rgba(255,255,255,0.8)" />
                <Text style={styles.detailsText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(16, 16, 34, 0.4)',
    justifyContent: 'space-between',
  },
  topSection: {
    padding: SIZES.medium,
  },
  progressBar: {
    flexDirection: 'row',
    gap: 6,
    paddingVertical: SIZES.medium,
  },
  progressItem: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
  },
  activeProgress: {
    backgroundColor: COLORS.white,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SIZES.base,
  },
  iconBtn: {
    padding: SIZES.base,
  },
  bottomSection: {
    padding: SIZES.extraLarge,
    paddingBottom: 100, // Account for tab bar
    alignItems: 'center',
    backgroundColor: 'rgba(16, 16, 34, 0.8)',
  },
  bookInfo: {
    alignItems: 'center',
    marginBottom: SIZES.extraLarge,
  },
  title: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 48,
  },
  author: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: SIZES.large,
    marginTop: SIZES.base,
  },
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: SIZES.medium,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailsText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: SIZES.medium,
    fontWeight: '600',
  },
});

export default DiscoverScreen;
