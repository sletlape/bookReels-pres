import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';
import CustomButton from '../components/CustomButton';

const ProfileScreen = () => {
  const badges = [
    { id: 1, name: "Speed Reader", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAusTi_O12AyCHnNdBVMs5qBrHCIte3R6zN-yLxPY8QCiC8GcyGklQNj06TP1moZL-0L4uLo2S237HGDedbf-eblpU0A7Jv-hvhnfOFRhMDDxQReoFqrwzPKnPdjQ1FuHYxRy32pEBDIjZC1yCTz36K-q05ZLbbPViB9mFeo6CLPqK9jwQNju4t71Nj_SzrNB_UJVPgxb07Zfae_hmdlvPNI3skjyyoQFUvAEiYFGSgw7gPj7ZXL9a0feA0YrF16dzH5ZqwCyhv8FTh" },
    { id: 2, name: "Bookworm", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcmuUedjdYAydazkjuLrz44YGy5qGl8kvWSf7TEaAzPhVJk8q6DtQzsMi5Q13qj4NmKM_BjdGhL_lxAWB3cYIKjN2si5ylVIXYtf0od0DEmTesl4xNfm3chGP8jo8h3tRhOl231gXxAP5PNSXNs5dVlQb_yNu0SRVptgEhlmLbL5HPxLjJI-IHrMWIhDST_RCrYCDC3yGYvLDXnEs12ujympTE0mefKdiGBks3o8VXAJ7eAJN_rRDNfav4od0KaspApGziFjqDGays" },
    { id: 3, name: "Daily Reader", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVo7RxN5Z56rtmdID25tD_KYgSUlwHzfuxog72LGbT90t68wxTlY9X1xU-ri05SGslRQOQaKc9DdOFxWExHv9O-9g-JRax1YA8u7DtNmWR3u6uEsxamhtQrdyXMyCFzSD6TKj--71QwvQ_WclHJ0FDumEcUTQ8OShF-ZJQr_BsXfbA5-DY-Ctwy5QQ2wbU0IJ41F8vReYsSutkksxdEAMfZvAljBTLs2zBt8jkLQKOSBBZXWFlDF5qqAT3PZgkcUrSRTuXiFmXrvug" }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity><Icon name="settings" size={30} color={COLORS.text.secondaryDark} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
             <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz1HrGpAN8RASahJ8-EJ-FXiqMicQJO-i-Qji_OXa8SLilK6KShsZV35s7l5Tvg1sBDxVIZDvhKfQ0Zy-zP87XLssevwwV8ZOw-tddNWg50icAJewl6sRGLZX55P3d9NvvlxqZ44mmqDKVvnp0a9nH4TsSdU_tpD1NLeGxy1fEQENsWXcFI81zqBZ6ub1828q33EotIro-5SWMrkw3FDbeQFeCFP9i7wqie_aBiBecECPBea4gNiTxNbaZ1ds1dms9ivJ5LMKJOoPv' }}
                style={styles.avatar}
             />
          </View>
          <Text style={styles.userName}>AlexReader</Text>
          <Text style={styles.handle}>@alex_reader</Text>
          <CustomButton 
             title="Edit Profile" 
             variant="outline" 
             style={styles.editBtn} 
             textStyle={styles.editBtnText} 
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
             <View style={styles.statIconHeader}>
               <Icon name="local_fire_department" color={COLORS.primary} />
               <Text style={styles.statLabel}>Reading Streak</Text>
             </View>
             <Text style={styles.statValue}>15 Days</Text>
          </View>
          <View style={styles.statCard}>
             <Text style={styles.statLabel}>Overall Progress</Text>
             <View style={styles.progressTrack}>
               <View style={[styles.progressFill, { width: '75%' }]} />
             </View>
             <Text style={styles.progressText}>75%</Text>
          </View>
        </View>

        <View style={styles.badgesSection}>
          <Text style={styles.sectionTitle}>Badges</Text>
          <View style={styles.badgeGrid}>
            {badges.map(badge => (
              <View key={badge.id} style={styles.badgeItem}>
                <View style={styles.badgeCircle}>
                  <Image source={{ uri: badge.icon }} style={styles.badgeImage} resizeMode="contain" />
                </View>
                <Text style={styles.badgeName}>{badge.name}</Text>
              </View>
            ))}
          </View>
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
    color: COLORS.text.secondaryDark,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: SIZES.extraLarge,
  },
  avatarContainer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    overflow: 'hidden',
    marginBottom: SIZES.medium,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userName: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
  },
  handle: {
    color: COLORS.text.secondaryDark,
    fontSize: 16,
    marginBottom: SIZES.medium,
  },
  editBtn: {
    width: 160,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'transparent',
  },
  editBtnText: {
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: SIZES.medium,
    gap: SIZES.medium,
  },
  statCard: {
    flex: 1,
    padding: SIZES.extraLarge,
    backgroundColor: COLORS.background.dark,
    borderWidth: 1,
    borderColor: 'rgba(147, 155, 159, 0.2)',
    borderRadius: SIZES.radiusLg,
  },
  statIconHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  statLabel: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
    fontWeight: '500',
  },
  statValue: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressTrack: {
    height: 16,
    backgroundColor: 'rgba(147, 155, 159, 0.2)',
    borderRadius: 8,
    marginVertical: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  progressText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  badgesSection: {
    padding: SIZES.medium,
    paddingBottom: 100,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: SIZES.extraLarge,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.medium,
    justifyContent: 'space-between',
  },
  badgeItem: {
    width: '28%',
    alignItems: 'center',
    gap: 8,
  },
  badgeCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(147, 155, 159, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  badgeImage: {
    width: '100%',
    height: '100%',
  },
  badgeName: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default ProfileScreen;
