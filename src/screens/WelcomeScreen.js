import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import CustomButton from '../components/CustomButton';
import Icon from '../components/Icon';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.brand}>
          <Icon name="auto_stories" color={COLORS.accent} size={60} />
          <Text style={styles.title}>BookReels</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.imagePlaceholder}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAomLAF-bP7FVBpGBrEz-JoHR0_MevFywSCFxK7wY9uorwzu-VShkoofgkkMYodm2RGxAeBv95vUOQXwN5npAR7GVzWdiNzxEKXBt04VRdDrG8EIMQitqSrz8DGrtsiPQcfheii5_hqvN-UuxM4WUzVi0f97AwKMjosPOIVY24VlfbVMt3z0hhqZNE26te2FqH-TfSo64s6HKobQLlOFDlQ9sBj8iqNIV9LKmSW8tQ6-fNBxhlujkMA8t4HSzCZDF7xhTurRXGSno9_' }}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.subtitle}>Read Together, Grow Together</Text>
          <Text style={styles.tagline}>Your Social Reading Journey Starts Here.</Text>
        </View>

        <View style={styles.actions}>
          <CustomButton 
            title="Create Account" 
            onPress={() => navigation.navigate('MainTabs')} 
            style={{ backgroundColor: COLORS.accent }}
          />
          <CustomButton 
            title="Log In" 
            variant="outline" 
            onPress={() => navigation.navigate('MainTabs')} 
          />
          
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>Or continue with</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialIcon}><Text style={styles.socialText}>G</Text></TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}><Text style={styles.socialText}>A</Text></TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}><Text style={styles.socialText}>in</Text></TouchableOpacity>
          </View>
        </View>

        <Text style={styles.footer}>
          By continuing, you agree to our <Text style={styles.link}>Terms of Service</Text> and <Text style={styles.link}>Privacy Policy</Text>.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.dark,
  },
  content: {
    flex: 1,
    padding: SIZES.extraLarge,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    alignItems: 'center',
    gap: SIZES.base,
    marginTop: SIZES.extraLarge,
  },
  title: {
    color: COLORS.white,
    fontSize: 32,
    fontFamily: FONTS.display,
    fontWeight: 'bold',
  },
  hero: {
    alignItems: 'center',
    width: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    marginBottom: SIZES.extraLarge,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  subtitle: {
    color: COLORS.white,
    fontSize: SIZES.extraLarge,
    fontFamily: FONTS.display,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tagline: {
    color: COLORS.text.secondaryDark,
    fontSize: SIZES.medium,
    fontFamily: FONTS.display,
    textAlign: 'center',
    marginTop: SIZES.base,
  },
  actions: {
    width: '100%',
    gap: SIZES.medium,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SIZES.base,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.slate[700],
  },
  dividerText: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    marginHorizontal: SIZES.medium,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SIZES.medium,
  },
  socialIcon: {
    width: 50,
    height: 50,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.slate[700],
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  footer: {
    color: COLORS.text.secondaryDark,
    fontSize: 10,
    textAlign: 'center',
    paddingBottom: SIZES.base,
  },
  link: {
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;
